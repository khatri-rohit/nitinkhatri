/**
 * What the orb says when the pointer is held on an element with `data-agent="key"`. One key, several
 * lines; the orb never says the same line twice in a row. Every line ends with a period, as in the reference.
 */
export const AGENT_LINES: Record<string, readonly string[]> = {
  home: ["Nitin Khatri. Remember the name.", "Back to the start."],
  "nav-work": ["The work, all in one place.", "Go on, have a look."],
  "nav-about": ["The person behind the pixels.", "Want to know who made this?"],
  "nav-email": ["The fastest way to reach him.", "One click and you're writing."],
  portrait: ["That's Nitin, drawn in 0s and 1s.", "Self-portrait, in binary.", "He drew himself in code."],
  "about-h": ["Making images since childhood. Still counting.", "It started with sketchbooks."],
  email: [
    "Contact Nitin Khatri at this email if you want to work with him.",
    "Write to Nitin. He reads everything.",
    "This inbox is open for work.",
  ],
  copy: ["One tap and the address is yours.", "Copy it. Paste it. Say hello."],
  linkedin: ["The formal side of Nitin.", "Say hello on LinkedIn."],
  "contact-h": ["Let's make the next one. That means you.", "The last sheet. The first hello."],
  work: ["One of his favourites.", "Made with care.", "He'd love to show you this one."],
  career: ["He's worn a few hats.", "One of the rooms he works in.", "Many rooms, as he says."],
};
