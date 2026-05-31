from typing import List, Dict

class TokenOptimizer:
    @staticmethod
    def condense_history(messages: List[Dict[str, str]], max_chars: int = 8000) -> str:
        """
        Transforms an array of database messages into an optimized, 
        compact textual history log block for LLM parsing.
        """
        condensed_logs = []
        current_length = 0
        
        # Process backwards from the most recent messages to preserve late context
        for msg in reversed(messages):
            role = msg.get("role", "user").upper()
            content = msg.get("content", "")
            formatted_line = f"[{role}]: {content}\n"
            
            if current_length + len(formatted_line) > max_chars:
                condensed_logs.append("[... Earlier Context Safely Truncated by Optimizer ...]")
                break
                
            condensed_logs.append(formatted_line)
            current_length += len(formatted_line)
            
        return "".join(reversed(condensed_logs))