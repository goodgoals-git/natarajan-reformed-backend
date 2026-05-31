const ChatThread = require('../models/ChatThread');
const axios = require('axios');

// Route updates to the background Python engine over internal localhost
const PYTHON_WORKER_URL = 'http://127.0.0.1:5000/internal';

exports.getSidebarTree = async (req, res) => {
    try {
        const threads = await ChatThread.find({ userId: req.user.id })
            .sort({ updatedAt: -1 })
            .select('threadId title groupName updatedAt');

        // Dynamically groups threads by groupName for the collapsible tree structure
        const groupedTree = threads.reduce((acc, thread) => {
            const group = thread.groupName.toLowerCase();
            if (!acc[group]) acc[group] = [];
            acc[group].push(thread);
            return acc;
        }, {});

        res.status(200).json({ tree: groupedTree });
    } catch (error) {
        res.status(500).json({ error: 'Failed to aggregate sidebar workspace architecture.' });
    }
};

exports.syncThread = async (req, res) => {
    try {
        const { threadId, messages, currentPrompt } = req.body;
        if (!threadId || !messages) {
            return res.status(400).json({ error: 'Payload validation failed.' });
        }

        let thread = await ChatThread.findOne({ threadId, userId: req.user.id });
        
        // Base variables for our folder clustering logic
        let assignedGroup = thread ? thread.groupName : 'uncategorized';
        let assignedTitle = thread ? thread.title : 'untitled thread';

        // Check if there is a fresh text prompt to analyze for paths or categorizations
        if (currentPrompt) {
            try {
                const pyResponse = await axios.post(`${PYTHON_WORKER_URL}/parse-path`, {
                    raw_text_prompt: currentPrompt,
                    existing_groups: Object.keys(await ChatThread.find({ userId: req.user.id }).distinct('groupName'))
                });
                
                if (pyResponse.data.has_reference) {
                    assignedGroup = pyResponse.data.suggested_group || assignedGroup;
                    assignedTitle = pyResponse.data.suggested_title || assignedTitle;
                }
            } catch (err) {
                console.error('⚠️ Direct loopback hook to Python service encountered a lag spike.');
            }
        }

        if (!thread) {
            thread = new ChatThread({
                userId: req.user.id,
                threadId,
                title: assignedTitle,
                groupName: assignedGroup,
                messages
            });
        } else {
            thread.messages = messages;
            thread.groupName = assignedGroup;
            thread.title = assignedTitle;
        }

        await thread.save();
        res.status(200).json({ status: 'Secure Sync ◉', thread });
    } catch (error) {
        res.status(500).json({ error: 'Database synchronization failure.' });
    }
};

exports.resolveContextFetch = async (req, res) => {
    try {
        const { pathString } = req.body; // e.g., "linear-regression/principles"
        const segments = pathString.split('/');
        if (segments.length < 2) return res.status(400).json({ error: 'Invalid address context format.' });

        const groupName = segments[0].toLowerCase();
        const title = segments[1].replace(/-/g, ' ').toLowerCase();

        const referencedThread = await ChatThread.findOne({
            userId: req.user.id,
            groupName: groupName,
            title: { $regex: new RegExp(title, 'i') }
        }).select('messages');

        if (!referencedThread) return res.status(404).json({ error: 'Context reference asset not located.' });

        res.status(200).json({ messages: referencedThread.messages });
    } catch (error) {
        res.status(500).json({ error: 'Internal context resolving anomaly.' });
    }
};