/**
 * Prefix tree for tab-completion.
 *
 * A trie stores words by their *path*, not their value: each edge is one character, so every
 * node implicitly represents the prefix spelled out by the route from the root. That's why
 * completion is cheap — walking `git-` costs four steps regardless of how many commands exist,
 * and everything reachable below that node is, by construction, exactly the set of matches.
 *
 * A sorted array with binary search would also work for a list this small. The trie earns its
 * place when you want the *longest common prefix* of the matches (what a shell fills in when
 * you hit Tab once and the completion is ambiguous), which falls out of the structure for free:
 * descend while a node has exactly one child and isn't itself a terminal word.
 */

class TrieNode {
  children = new Map<string, TrieNode>();
  /** marks the end of an inserted word — "cat" can be a word while "cats" also exists */
  terminal = false;
}

export class Trie {
  private root = new TrieNode();
  private count = 0;

  insert(word: string): void {
    let node = this.root;
    for (const ch of word) {
      let next = node.children.get(ch);
      if (!next) {
        next = new TrieNode();
        node.children.set(ch, next);
      }
      node = next;
    }
    if (!node.terminal) this.count++;
    node.terminal = true;
  }

  get size(): number {
    return this.count;
  }

  /** Walk to the node representing `prefix`, or null if no word starts with it. */
  private descend(prefix: string): TrieNode | null {
    let node = this.root;
    for (const ch of prefix) {
      const next = node.children.get(ch);
      if (!next) return null;
      node = next;
    }
    return node;
  }

  has(word: string): boolean {
    return this.descend(word)?.terminal ?? false;
  }

  /** Every word starting with `prefix`, in insertion-independent (lexicographic) order. */
  complete(prefix: string): string[] {
    const start = this.descend(prefix);
    if (!start) return [];

    const out: string[] = [];
    // iterative DFS so a pathological input can't blow the call stack
    const stack: [TrieNode, string][] = [[start, prefix]];
    while (stack.length) {
      const [node, word] = stack.pop()!;
      if (node.terminal) out.push(word);
      // push reversed so the shallowest sibling pops first → lexicographic output
      const keys = [...node.children.keys()].sort().reverse();
      for (const ch of keys) stack.push([node.children.get(ch)!, word + ch]);
    }
    return out.sort();
  }

  /**
   * The longest prefix shared by every completion of `prefix` — i.e. how far a shell can
   * safely fill in on Tab. Descend while there is exactly one way forward and stopping
   * would not skip past a complete word.
   */
  longestCommonPrefix(prefix: string): string {
    let node = this.descend(prefix);
    if (!node) return prefix;

    let out = prefix;
    while (node.children.size === 1 && !node.terminal) {
      const [ch, next] = [...node.children.entries()][0];
      out += ch;
      node = next;
    }
    return out;
  }
}
