import re
from typing import List, Dict, Optional

class PathResolver:
    def __init__(self):
        # Captures patterns like /linear-regression/basic-principles or /math/calculus
        self.path_regex = re.compile(r'/([a-zA-Z0-9_-]+)/([a-zA-Z0-9_-]+)')

    def extract_references(self, text: str) -> List[Dict[str, str]]:
        """Scans raw prompt text for explicit cross-chat addresses."""
        matches = self.path_regex.findall(text)
        results = []
        for match in matches:
            results.append({
                "group": match[0].lower(),
                "title": match[1].replace('-', ' ').lower()
            })
        return results

    def analyze_intent(self, prompt: str, existing_groups: List[str]) -> Dict:
        """
        Determines if the prompt belongs in an existing directory cluster 
        or if it features an inline cross-reference token.
        """
        references = self.extract_references(prompt)
        has_reference = len(references) > 0
        
        suggested_group = None
        suggested_title = None
        
        # Simple heuristic fallback: if a user mentions an existing folder group, 
        # suggest auto-clustering the thread into that group.
        tokens = prompt.lower().split()
        for group in existing_groups:
            if group.lower() in tokens:
                suggested_group = group.lower()
                break

        # Generate a fast, clean slug for title suggestions if this is turn 1
        clean_words = [w for w in tokens if w.isalnum()][:4]
        if clean_words:
            suggested_title = " ".join(clean_words)

        return {
            "has_reference": has_reference,
            "references": references,
            "suggested_group": suggested_group,
            "suggested_title": suggested_title
        }