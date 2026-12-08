/* Placeholder content for the LETRS Connect prototype. Every name, title, description and number is invented. */
window.LC = (() => {
  const TOPICS = ["Phonological Awareness", "Phonics", "Vocabulary", "Fluency", "Reading Comprehension", "Writing", "Leadership", "Multilingual Learners", "Assessment"];

  // Portraits: Midjourney placeholders made for the original Figma prototype, plus free-license stock photos.
  const IMG = {
    rebecca: "img/session-1.webp", marcus: "img/session-2.webp", lou: "img/session-3.webp", lucy: "img/session-4.webp", charles: "img/session-5.webp",
    bill: "img/spotlight-1.webp", mark: "img/spotlight-3.webp", sophia: "img/spotlight-4.webp", andre: "img/spotlight-5.webp",
    ev1: "img/spotlight-5.webp", ev2: "img/session-1.webp",
    stills: ["img/session-4.webp", "img/session-1.webp", "img/session-3.webp", "img/session-2.webp"]
  };

  const AUTHORS = {
    rebecca: { name: "Rebecca Caulson, CCC-SLP", color: "#e8772e", role: "Speech-Language Pathologist and Literacy Consultant" },
    marcus: { name: "Marcus Hale, EdD", color: "#2f9a4c", role: "Director of Literacy Programs" },
    lou: { name: "Lou Brooks, EdD", color: "#3756b8", role: "Writing Researcher and Author" },
    lucy: { name: "Lucy Umanah, EdD", color: "#b0397a", role: "Early Literacy Specialist" },
    charles: { name: "Charles Micron, PhD", color: "#0f7d8c", role: "Professor of Reading Education" },
    bill: { name: "Bill Coats, EdD", color: "#3756b8", role: "National Literacy Consultant" },
    mark: { name: "Mark Willis, EdD", color: "#5b5f6a", role: "Former Superintendent" },
    sophia: { name: "Sophia Wright, EdD", color: "#2f9a4c", role: "Vocabulary Researcher" },
    andre: { name: "Andre Fields, MA", color: "#e8772e", role: "Instructional Coach" }
  };

  const SESSIONS = [
    { id: 1, title: "Building Strong Vocabulary Foundations: Strategies for Young Learners", a: "rebecca", topic: "Vocabulary", prog: 42, added: 12 },
    { id: 2, title: "Integrating Reading and Writing: Essential Strategies for Young Learners", a: "marcus", topic: "Writing", prog: 8, added: 11 },
    { id: 3, title: "The Science of Writing with the Science of Reading: Foundations", a: "lou", topic: "Writing", prog: 8, added: 10 },
    { id: 4, title: "Phoneme Awareness Essentials: Building Blocks for Early Literacy", a: "lucy", topic: "Phonological Awareness", prog: 8, added: 9 },
    { id: 5, title: "Reading Fluency in Practice: From Accuracy to Expression", a: "charles", topic: "Fluency", prog: 0, added: 8 },
    { id: 6, title: "Leading a Schoolwide Literacy Plan: Where to Start", a: "mark", topic: "Leadership", prog: 0, added: 7 },
    { id: 7, title: "Foundational Skills for Multilingual Learners", a: "sophia", topic: "Multilingual Learners", prog: 100, added: 6 },
    { id: 8, title: "Morphology Matters: Teaching Word Parts Across the Grades", a: "andre", topic: "Vocabulary", prog: 0, added: 5 },
    { id: 9, title: "Using Screening Data to Plan Small-Group Instruction", a: "bill", topic: "Assessment", prog: 0, added: 4 }
  ];

  // kind: "slide" draws a quote card, "frame" shows the speaker inside the branded frame.
  const SPOTS = [
    { id: 1, title: "Can or Should You Teach Phoneme Awareness with Letters?", a: "bill", topic: "Phonological Awareness", dur: 186, added: 12, kind: "frame",
      desc: "You've probably heard that phoneme awareness instruction has to be entirely oral. The research tells a more useful story.",
      rel: [4, "m1", "r1"], find: ["phoneme awareness", "Bill Coats"],
      tr: "Hi, I'm Bill Coats. You've probably heard that phoneme awareness instruction has to be entirely oral. Research over the last two decades tells a different story. When students connect the sounds they hear to the letters that represent them, both skills grow faster. That doesn't mean we stop doing oral activities. It means we bring in letters as soon as students can hear and say the sounds. Try this tomorrow. After an oral segmenting activity, have students map each sound to a letter tile. Then ask them to read the word back." },
    { id: 2, title: "How Does Fluency Impact Early Literacy Development?", a: "rebecca", topic: "Fluency", dur: 162, added: 11, kind: "slide",
      slide: "<em>Fluency</em> is the bridge between word reading and comprehension.",
      desc: "Fluency is more than speed. Learn how accuracy, rate and expression work together.",
      rel: [5, "m3", "r2"], find: ["fluency", "Rebecca Caulson"],
      tr: "Fluency is often measured with a stopwatch, so it's easy to think it's about speed. But fluent reading has three parts: accuracy, a natural rate and expression. When decoding becomes automatic, students have attention left over for meaning. Model expressive reading, then have students reread the same short passage with a partner." },
    { id: 3, title: "How to Support Classroom Educators Adopting New Literacy Resources", a: "mark", topic: "Leadership", dur: 186, added: 10, kind: "frame",
      desc: "Practical ways leaders can give teachers time, coaching and clear priorities during a curriculum shift.",
      rel: [6, "m4", "r3"], find: ["leadership", "Mark Willis"],
      tr: "When you take on a complex problem like low literacy achievement, you're working inside a complex system. Teachers feel every part of it at once. So adoption isn't only about new materials. It's about time to learn them, coaching while they're used, and clear signals about what matters most. Start small. Pick one routine, support it well, and celebrate what students can now do." },
    { id: 4, title: "How Can Vocabulary Instruction Be Optimized Using the Science of Reading?", a: "sophia", topic: "Vocabulary", dur: 174, added: 9, kind: "frame",
      desc: "Choosing high-utility words, teaching them explicitly and coming back to them all week.",
      rel: [1, "m4", "r4"], find: ["vocabulary", "Sophia Wright"],
      tr: "Students learn most words incidentally, through reading and conversation. But the words that unlock academic text often need direct teaching. Choose a few high-utility words from the text you're about to read. Give a student-friendly definition, show the word in more than one context, and have students use it out loud. Then come back to those words across the week." },
    { id: 5, title: "Why Background Knowledge Drives Comprehension", a: "andre", topic: "Reading Comprehension", dur: 198, added: 8, kind: "slide",
      slide: "<em>Knowledge</em> is the engine of comprehension.<small>Build it on purpose, one connected text set at a time.</small>",
      desc: "Why two students who decode equally well can understand a passage very differently.",
      rel: [8, "m6", "r4"], find: ["comprehension", "Andre Fields"],
      tr: "Two students can decode the same passage perfectly and understand it very differently. The difference is often what they already know about the topic. Knowledge-building units, connected texts on one topic and rich discussion give every student a foundation to read with understanding." },
    { id: 6, title: "Decodable Text: A Bridge, Not a Destination", a: "lucy", topic: "Phonics", dur: 150, added: 7, kind: "slide",
      slide: "Decodable text is a <em>bridge</em>, not a destination.",
      desc: "How to use decodable text to practice new patterns, and when to move students on.",
      rel: [4, "m2", "r1"], find: ["phonics", "Lucy Umanah"],
      tr: "Decodable texts give students a place to practice the patterns they've just learned. They're most useful early, when students are building accuracy. As patterns become automatic, move students into a wider range of text so they can apply their skills and grow vocabulary and knowledge." },
    { id: 7, title: "Five Parts of a Schoolwide Literacy System", a: "mark", topic: "Leadership", dur: 240, added: 6, kind: "slide",
      slide: "Five parts of a <em>schoolwide</em> literacy system<small>Leadership · Assessment · Instruction · Intervention · Family partnership</small>",
      desc: "A quick tour of the structures that keep strong literacy instruction going year after year.",
      rel: [6, "m5", "r3"], find: ["leadership", "Mark Willis"],
      tr: "A strong literacy system has five parts that work together: leadership, assessment, core instruction, intervention and family partnership. When one is missing, the others carry extra weight. Start by mapping what you already have, then choose the one part that would make the biggest difference next year." },
    { id: 8, title: "Morphology in Five Minutes a Day", a: "andre", topic: "Vocabulary", dur: 210, added: 5, kind: "slide",
      slide: "One <em>morpheme</em> can unlock dozens of words.",
      desc: "A short daily routine for teaching prefixes, suffixes and roots.",
      rel: [8, "m2", "r4"], find: ["morphology", "Andre Fields"],
      tr: "Morphology instruction doesn't need a big block of time. Pick one prefix, suffix or root a day. Show three words that share it, talk about what they have in common, and have students build a new word with it. Over a year, that's nearly two hundred word parts." },
    { id: 9, title: "What Good Screening Data Tells You", a: "lou", topic: "Assessment", dur: 168, added: 4, kind: "frame",
      desc: "How to read screening results to plan instruction rather than just sort students.",
      rel: [9, "m7", "r5"], find: ["assessment", "Lou Brooks"],
      tr: "Screening data is most useful when it changes what happens in the classroom tomorrow. Look for patterns across a class, not just individual scores. If most students miss the same skill, that's a core instruction question. If a few do, that's a small-group question." }
  ];

  const ITEMS = [
    { id: "m1", type: "modeling", title: "Additive Sound-by-Sound Blending", topic: "Phonological Awareness", min: 3, desc: "This classroom video from LETRS Unit 3, Session 4 models additive sound-by-sound blending with a small group." },
    { id: "m2", type: "modeling", title: "Building Words with Prefixes", topic: "Phonics", min: 8, desc: "This classroom video from LETRS Unit 5, Session 2 shows a teacher building word families with common prefixes." },
    { id: "m3", type: "modeling", title: "Echo Reading for Expression", topic: "Fluency", min: 6, desc: "This classroom video from LETRS Unit 2, Session 6 models an echo reading routine with corrective feedback." },
    { id: "m4", type: "modeling", title: "Teaching Tier 2 Words in Context", topic: "Vocabulary", min: 11, desc: "This classroom video from LETRS Unit 5, Session 3 shows explicit vocabulary instruction inside an informational text lesson." },
    { id: "m5", type: "modeling", title: "Data Meeting Walkthrough", topic: "Leadership", min: 14, desc: "This video follows a grade-level team as it reviews screening data and plans next steps." },
    { id: "m6", type: "modeling", title: "Asking Text-Dependent Questions", topic: "Reading Comprehension", min: 9, desc: "This classroom video from LETRS Unit 6, Session 1 models questions that send students back to the text." },
    { id: "m7", type: "modeling", title: "Administering a Phonics Screener", topic: "Assessment", min: 7, desc: "This video shows a teacher giving a one-minute phonics screener to a second-grade student." },
    { id: "m8", type: "modeling", title: "Sentence Combining with Conjunctions", topic: "Writing", min: 5, desc: "This classroom video from LETRS Unit 7, Session 2 models combining short sentences with because, but and so." },
    { id: "x1", type: "resource", kind: "Analysis Tool", title: "Contrastive Analysis Chart", topic: "Multilingual Learners", size: "1.94 MB", isNew: true, desc: "Charts showing how a student's home language may shape English pronunciation and spelling patterns." },
    { id: "x2", type: "resource", kind: "Application", title: "Applying Sentence Expansion in Your Classroom", topic: "Writing", size: "101.27 KB", session: 2, desc: "Try a sentence expansion routine with your students and reflect on how it worked." },
    { id: "x3", type: "resource", kind: "Assessments", title: "Phoneme Awareness Quick Check", topic: "Assessment", size: "485.14 KB", desc: "A printable quick check for blending, segmenting and manipulating phonemes." },
    { id: "x4", type: "resource", kind: "Resources", title: "Technology Requirements 2026–27", topic: "Assessment", size: "200.16 KB", desc: "Recommended devices and browsers for this application." },
    { id: "x5", type: "resource", kind: "Poster", title: "Sound Wall Reference Poster", topic: "Phonological Awareness", size: "575.84 KB", desc: "Print-ready poster mapping phonemes to mouth positions for classroom sound walls." },
    { id: "x6", type: "resource", kind: "Poster", title: "Syllable Types Poster", topic: "Phonics", size: "1.21 MB", desc: "The six syllable types with example words and color coding." },
    { id: "x7", type: "resource", kind: "Template", title: "Weekly Progress Monitoring Log", topic: "Fluency", size: "92.40 KB", desc: "Editable template for tracking oral reading accuracy and rate across a five-day cycle." },
    { id: "x8", type: "resource", kind: "Poster", title: "Morpheme Matrix Poster", topic: "Vocabulary", size: "840.86 KB", desc: "A word matrix showing how one root combines with common prefixes and suffixes." },
    { id: "r1", type: "research", kind: "Research", title: "Research Brief: Phoneme Awareness and Letters", topic: "Phonological Awareness", size: "613.08 KB", desc: "A summary of studies comparing oral-only phoneme awareness instruction with instruction that adds letters." },
    { id: "r2", type: "research", kind: "Research", title: "Research Brief: Repeated Reading", topic: "Fluency", size: "322.09 KB", desc: "What studies say about repeated reading, feedback and transfer to new texts." },
    { id: "r3", type: "research", kind: "Research", title: "Research Brief: Literacy Leadership", topic: "Leadership", size: "1.33 MB", desc: "How principals and coaches sustain change in reading instruction across a school." },
    { id: "r4", type: "research", kind: "Research", title: "Research Brief: Vocabulary and Knowledge", topic: "Vocabulary", size: "2.49 MB", desc: "How word learning and background knowledge support each other in the early grades." },
    { id: "r5", type: "research", kind: "Research", title: "Research Brief: Universal Screening", topic: "Assessment", size: "706.52 KB", desc: "Why brief, repeated screening helps teams act early and what to look for in a screener." }
  ];

  const EVENTS = [
    { id: "e1", title: "Every Child Can Read: Keeping Belief at the Center", host: "Andre Fields with Mark Willis", date: "11/10/2026", img: "ev1",
      desc: "An energizing conversation about high expectations, strong instruction and the habits that help every student grow as a reader.", rec: true },
    { id: "e2", title: "Leading Change with the Science of Reading: Stories from the Field", host: "Rebecca Caulson with a panel of school leaders", date: "03/24/2026", img: "ev2",
      desc: "School and district leaders share how they started, sustained and scaled evidence-based literacy shifts.", rec: true, res: true }
  ];

  const STEPS = ["About the Session", "Why This Matters", "Watch: Key Ideas", "Classroom Example", "Practice Activity", "Your Turn!", "Q&A with the Author", "Application to LETRS", "Check for Understanding", "Additional Learning", "Session Feedback Survey", "Session Certificate"];

  return { TOPICS, IMG, AUTHORS, SESSIONS, SPOTS, ITEMS, EVENTS, STEPS };
})();
