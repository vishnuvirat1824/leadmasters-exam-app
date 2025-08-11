const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Question = require('./models/Question');

dotenv.config();

// 100+ Tech Questions Database
const techQuestions = [
  // JavaScript (20 questions)
  { question: "Which of the following is NOT a JavaScript data type?", options: { A: "String", B: "Boolean", C: "Float", D: "Number" }, correctAnswer: "C", subject: "JavaScript", difficulty: "Easy" },
  { question: "What is the difference between '==' and '===' in JavaScript?", options: { A: "No difference", B: "=== checks type and value, == only checks value", C: "== is faster", D: "=== is deprecated" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Medium" },
  { question: "What is a closure in JavaScript?", options: { A: "A way to close windows", B: "A function that has access to variables in its outer scope", C: "A method to end loops", D: "Error handling" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Hard" },
  { question: "Which method adds an element to the end of an array?", options: { A: "push()", B: "pop()", C: "shift()", D: "unshift()" }, correctAnswer: "A", subject: "JavaScript", difficulty: "Easy" },
  { question: "What does 'this' keyword refer to in JavaScript?", options: { A: "Current function", B: "Global object", C: "Object that owns the method", D: "Previous object" }, correctAnswer: "C", subject: "JavaScript", difficulty: "Medium" },
  { question: "What is hoisting in JavaScript?", options: { A: "Moving variables up", B: "Declarations moved to top of scope", C: "Lifting objects", D: "Debugging technique" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Hard" },
  { question: "What handles asynchronous operations in JavaScript?", options: { A: "Promises", B: "Callbacks", C: "Async/Await", D: "All of the above" }, correctAnswer: "D", subject: "JavaScript", difficulty: "Medium" },
  { question: "What is the output of typeof null?", options: { A: "null", B: "undefined", C: "object", D: "boolean" }, correctAnswer: "C", subject: "JavaScript", difficulty: "Hard" },
  { question: "Which method converts string to lowercase?", options: { A: "toLowerCase()", B: "toLower()", C: "lower()", D: "lowerCase()" }, correctAnswer: "A", subject: "JavaScript", difficulty: "Easy" },
  { question: "What is the purpose of bind() method?", options: { A: "Bind HTML elements", B: "Create function with specific 'this' value", C: "Connect databases", D: "Bind CSS styles" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Medium" },
  { question: "What is event delegation?", options: { A: "Assigning events to multiple elements", B: "Using parent to handle child events", C: "Delegating work", D: "Design pattern" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Hard" },
  { question: "How to create a new array?", options: { A: "Array.create()", B: "new Array()", C: "Array.new()", D: "createArray()" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Easy" },
  { question: "Difference between let and var?", options: { A: "No difference", B: "let has block scope, var has function scope", C: "var is newer", D: "let is faster" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Medium" },
  { question: "What is a prototype in JavaScript?", options: { A: "Template for objects", B: "Testing framework", C: "Design pattern", D: "Debugging tool" }, correctAnswer: "A", subject: "JavaScript", difficulty: "Hard" },
  { question: "Which operator is used for strict equality?", options: { A: "=", B: "==", C: "===", D: "!=" }, correctAnswer: "C", subject: "JavaScript", difficulty: "Easy" },
  { question: "What is Array.map() used for?", options: { A: "Filter arrays", B: "Create new array with transformed elements", C: "Sort arrays", D: "Find elements" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Medium" },
  { question: "What is destructuring in JavaScript?", options: { A: "Breaking code", B: "Extracting values from arrays/objects", C: "Destroying variables", D: "Debugging technique" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Medium" },
  { question: "What is spread operator (...) used for?", options: { A: "Spread butter", B: "Expand arrays or objects", C: "Create loops", D: "Handle errors" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Medium" },
  { question: "Difference between undefined and null?", options: { A: "No difference", B: "undefined means not assigned, null means intentionally empty", C: "null is faster", D: "undefined is deprecated" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Hard" },
  { question: "What is a Promise in JavaScript?", options: { A: "A commitment", B: "Object representing eventual completion of async operation", C: "Synchronous operation", D: "Type of variable" }, correctAnswer: "B", subject: "JavaScript", difficulty: "Hard" },

  // React (18 questions)
  { question: "What is the purpose of React hooks?", options: { A: "Add state to functional components", B: "Create class components", C: "Handle routing", D: "Manage CSS styles" }, correctAnswer: "A", subject: "React", difficulty: "Medium" },
  { question: "Purpose of 'key' prop in React lists?", options: { A: "Style list items", B: "Help React identify changed items", C: "Sort list items", D: "Add event listeners" }, correctAnswer: "B", subject: "React", difficulty: "Medium" },
  { question: "Which hook is used for side effects?", options: { A: "useState", B: "useEffect", C: "useContext", D: "useReducer" }, correctAnswer: "B", subject: "React", difficulty: "Easy" },
  { question: "What is JSX?", options: { A: "JavaScript XML", B: "Java Syntax Extension", C: "JavaScript Extension", D: "JSON XML" }, correctAnswer: "A", subject: "React", difficulty: "Easy" },
  { question: "What is the virtual DOM?", options: { A: "Copy of real DOM in memory", B: "Database", C: "Server", D: "CSS framework" }, correctAnswer: "A", subject: "React", difficulty: "Medium" },
  { question: "Method to update state in class components?", options: { A: "updateState()", B: "setState()", C: "changeState()", D: "modifyState()" }, correctAnswer: "B", subject: "React", difficulty: "Easy" },
  { question: "What is prop drilling?", options: { A: "Drilling holes in components", B: "Passing props through multiple levels", C: "Debugging technique", D: "Performance optimization" }, correctAnswer: "B", subject: "React", difficulty: "Hard" },
  { question: "Hook for managing complex state?", options: { A: "useState", B: "useEffect", C: "useReducer", D: "useContext" }, correctAnswer: "C", subject: "React", difficulty: "Medium" },
  { question: "Purpose of useContext hook?", options: { A: "Create context", B: "Consume context values", C: "Update context", D: "Delete context" }, correctAnswer: "B", subject: "React", difficulty: "Medium" },
  { question: "What is React.memo used for?", options: { A: "Memory management", B: "Memoizing component renders", C: "Creating memos", D: "Debugging" }, correctAnswer: "B", subject: "React", difficulty: "Hard" },
  { question: "Lifecycle method called after component mounts?", options: { A: "componentWillMount", B: "componentDidMount", C: "componentWillUpdate", D: "componentDidUpdate" }, correctAnswer: "B", subject: "React", difficulty: "Medium" },
  { question: "Difference between controlled and uncontrolled components?", options: { A: "No difference", B: "Controlled components have state managed by React", C: "Uncontrolled are faster", D: "Controlled are deprecated" }, correctAnswer: "B", subject: "React", difficulty: "Hard" },
  { question: "Purpose of React.Fragment?", options: { A: "Break components", B: "Group elements without extra DOM nodes", C: "Create code fragments", D: "Handle errors" }, correctAnswer: "B", subject: "React", difficulty: "Easy" },
  { question: "Hook to optimize performance by memoizing values?", options: { A: "useMemo", B: "useCallback", C: "useState", D: "useEffect" }, correctAnswer: "A", subject: "React", difficulty: "Medium" },
  { question: "Purpose of useCallback hook?", options: { A: "Call functions", B: "Memoize callback functions", C: "Create callbacks", D: "Handle events" }, correctAnswer: "B", subject: "React", difficulty: "Hard" },
  { question: "What is React Router used for?", options: { A: "Routing network traffic", B: "Client-side routing in React apps", C: "Server routing", D: "Database routing" }, correctAnswer: "B", subject: "React", difficulty: "Easy" },
  { question: "Purpose of componentDidUpdate?", options: { A: "Called before updates", B: "Called after updates", C: "Called when mounting", D: "Called when unmounting" }, correctAnswer: "B", subject: "React", difficulty: "Medium" },
  { question: "What is React Suspense used for?", options: { A: "Suspending animations", B: "Handling loading states for async components", C: "Pausing execution", D: "Error handling" }, correctAnswer: "B", subject: "React", difficulty: "Hard" },

  // Node.js (15 questions)
  { question: "Purpose of middleware in Express.js?", options: { A: "Handle database connections", B: "Process requests before route handlers", C: "Render HTML templates", D: "Manage user sessions" }, correctAnswer: "B", subject: "Node.js", difficulty: "Medium" },
  { question: "Module to create HTTP servers in Node.js?", options: { A: "fs", B: "path", C: "http", D: "url" }, correctAnswer: "C", subject: "Node.js", difficulty: "Easy" },
  { question: "What is the event loop in Node.js?", options: { A: "Loop for synchronous operations", B: "Mechanism for asynchronous operations", C: "Debugging tool", D: "Package manager" }, correctAnswer: "B", subject: "Node.js", difficulty: "Hard" },
  { question: "What is npm?", options: { A: "Node Package Manager", B: "New Programming Method", C: "Network Protocol Manager", D: "Node Process Manager" }, correctAnswer: "A", subject: "Node.js", difficulty: "Easy" },
  { question: "Method to read files asynchronously?", options: { A: "fs.readFile()", B: "fs.readFileSync()", C: "fs.read()", D: "fs.open()" }, correctAnswer: "A", subject: "Node.js", difficulty: "Medium" },
  { question: "Purpose of package.json?", options: { A: "Store user data", B: "Define project metadata and dependencies", C: "Configure server", D: "Store database connections" }, correctAnswer: "B", subject: "Node.js", difficulty: "Easy" },
  { question: "What is clustering in Node.js?", options: { A: "Grouping related code", B: "Running multiple Node.js processes", C: "Database clustering", D: "Code organization" }, correctAnswer: "B", subject: "Node.js", difficulty: "Hard" },
  { question: "Module for handling file paths?", options: { A: "fs", B: "path", C: "url", D: "http" }, correctAnswer: "B", subject: "Node.js", difficulty: "Easy" },
  { question: "Purpose of process.env?", options: { A: "Process data", B: "Access environment variables", C: "Manage processes", D: "Handle errors" }, correctAnswer: "B", subject: "Node.js", difficulty: "Medium" },
  { question: "What is a buffer in Node.js?", options: { A: "Temporary storage for binary data", B: "Debugging tool", C: "Type of variable", D: "Database connection" }, correctAnswer: "A", subject: "Node.js", difficulty: "Medium" },
  { question: "Method to create a web server?", options: { A: "http.createServer()", B: "server.create()", C: "http.server()", D: "createServer()" }, correctAnswer: "A", subject: "Node.js", difficulty: "Easy" },
  { question: "Purpose of 'require' function?", options: { A: "Require user input", B: "Import modules", C: "Create requirements", D: "Validate data" }, correctAnswer: "B", subject: "Node.js", difficulty: "Easy" },
  { question: "What is Express.js?", options: { A: "Fast delivery service", B: "Web framework for Node.js", C: "Database system", D: "Testing framework" }, correctAnswer: "B", subject: "Node.js", difficulty: "Easy" },
  { question: "What is nodemon used for?", options: { A: "Node monitoring", B: "Automatically restart server on file changes", C: "Package management", D: "Database management" }, correctAnswer: "B", subject: "Node.js", difficulty: "Medium" },
  { question: "What is the purpose of app.use() in Express?", options: { A: "Use applications", B: "Mount middleware functions", C: "Use databases", D: "Use templates" }, correctAnswer: "B", subject: "Node.js", difficulty: "Medium" }
];

// Add more questions to reach 100+
const additionalQuestions = [
  // Data Structures & Algorithms (15 questions)
  { question: "Time complexity of binary search?", options: { A: "O(n)", B: "O(log n)", C: "O(n²)", D: "O(1)" }, correctAnswer: "B", subject: "Data Structures & Algorithms", difficulty: "Medium" },
  { question: "Best average-case time complexity sorting algorithm?", options: { A: "Bubble Sort", B: "Selection Sort", C: "Quick Sort", D: "Insertion Sort" }, correctAnswer: "C", subject: "Data Structures & Algorithms", difficulty: "Medium" },
  { question: "Space complexity of merge sort?", options: { A: "O(1)", B: "O(log n)", C: "O(n)", D: "O(n²)" }, correctAnswer: "C", subject: "Data Structures & Algorithms", difficulty: "Hard" },
  { question: "What is a stack?", options: { A: "FIFO data structure", B: "LIFO data structure", C: "Random access structure", D: "Sorted structure" }, correctAnswer: "B", subject: "Data Structures & Algorithms", difficulty: "Easy" },
  { question: "What is a queue?", options: { A: "LIFO data structure", B: "FIFO data structure", C: "Random access structure", D: "Sorted structure" }, correctAnswer: "B", subject: "Data Structures & Algorithms", difficulty: "Easy" },
  { question: "Time complexity of array element access?", options: { A: "O(1)", B: "O(n)", C: "O(log n)", D: "O(n²)" }, correctAnswer: "A", subject: "Data Structures & Algorithms", difficulty: "Easy" },
  { question: "What is a binary tree?", options: { A: "Tree with exactly 2 nodes", B: "Tree where each node has at most 2 children", C: "Tree with binary data", D: "Tree with 2 levels" }, correctAnswer: "B", subject: "Data Structures & Algorithms", difficulty: "Medium" },
  { question: "Worst-case time complexity of quicksort?", options: { A: "O(n log n)", B: "O(n)", C: "O(n²)", D: "O(log n)" }, correctAnswer: "C", subject: "Data Structures & Algorithms", difficulty: "Hard" },
  { question: "What is a hash table?", options: { A: "Sorted array", B: "Data structure that maps keys to values", C: "Type of tree", D: "Linked list" }, correctAnswer: "B", subject: "Data Structures & Algorithms", difficulty: "Medium" },
  { question: "Time complexity of hash table insertion (average)?", options: { A: "O(1)", B: "O(n)", C: "O(log n)", D: "O(n²)" }, correctAnswer: "A", subject: "Data Structures & Algorithms", difficulty: "Medium" },
  { question: "What is a linked list?", options: { A: "Array of links", B: "Linear data structure with nodes", C: "Type of tree", D: "Sorting algorithm" }, correctAnswer: "B", subject: "Data Structures & Algorithms", difficulty: "Easy" },
  { question: "What is dynamic programming?", options: { A: "Programming that changes at runtime", B: "Solving problems by breaking into subproblems", C: "Dynamic typing", D: "Runtime compilation" }, correctAnswer: "B", subject: "Data Structures & Algorithms", difficulty: "Hard" },
  { question: "What is Big O notation?", options: { A: "Big circle notation", B: "Describes algorithm time/space complexity", C: "Mathematical operator", D: "Programming language" }, correctAnswer: "B", subject: "Data Structures & Algorithms", difficulty: "Medium" },
  { question: "What is a graph?", options: { A: "Visual chart", B: "Collection of nodes and edges", C: "Type of array", D: "Sorting method" }, correctAnswer: "B", subject: "Data Structures & Algorithms", difficulty: "Medium" },
  { question: "What is recursion?", options: { A: "Repeating code", B: "Function calling itself", C: "Loop structure", D: "Error handling" }, correctAnswer: "B", subject: "Data Structures & Algorithms", difficulty: "Easy" },

  // Databases (12 questions)
  { question: "Which is a NoSQL database?", options: { A: "MySQL", B: "PostgreSQL", C: "MongoDB", D: "SQLite" }, correctAnswer: "C", subject: "Databases", difficulty: "Easy" },
  { question: "What does ACID stand for?", options: { A: "Atomicity, Consistency, Isolation, Durability", B: "Accuracy, Consistency, Integrity, Durability", C: "Atomicity, Concurrency, Isolation, Durability", D: "Accuracy, Concurrency, Integrity, Durability" }, correctAnswer: "A", subject: "Databases", difficulty: "Medium" },
  { question: "What is database normalization?", options: { A: "Making database faster", B: "Organizing data to reduce redundancy", C: "Backing up database", D: "Encrypting database" }, correctAnswer: "B", subject: "Databases", difficulty: "Hard" },
  { question: "What is a primary key?", options: { A: "Main password", B: "Unique identifier for table rows", C: "First column", D: "Database name" }, correctAnswer: "B", subject: "Databases", difficulty: "Easy" },
  { question: "What is SQL?", options: { A: "Structured Query Language", B: "Simple Query Language", C: "Standard Query Language", D: "Secure Query Language" }, correctAnswer: "A", subject: "Databases", difficulty: "Easy" },
  { question: "What is a foreign key?", options: { A: "Key from another country", B: "Reference to primary key in another table", C: "Encrypted key", D: "Backup key" }, correctAnswer: "B", subject: "Databases", difficulty: "Medium" },
  { question: "What is an index in databases?", options: { A: "Table of contents", B: "Data structure to improve query performance", C: "First row", D: "Database size" }, correctAnswer: "B", subject: "Databases", difficulty: "Medium" },
  { question: "What is a JOIN in SQL?", options: { A: "Joining tables", B: "Combining rows from multiple tables", C: "Adding new table", D: "Connecting databases" }, correctAnswer: "B", subject: "Databases", difficulty: "Medium" },
  { question: "What is a transaction?", options: { A: "Database purchase", B: "Sequence of operations as single unit", C: "Data transfer", D: "Table creation" }, correctAnswer: "B", subject: "Databases", difficulty: "Hard" },
  { question: "What is database sharding?", options: { A: "Breaking database", B: "Horizontal partitioning of data", C: "Database backup", D: "Data encryption" }, correctAnswer: "B", subject: "Databases", difficulty: "Hard" },
  { question: "What is CRUD?", options: { A: "Create, Read, Update, Delete", B: "Copy, Read, Update, Delete", C: "Create, Remove, Update, Delete", D: "Copy, Remove, Update, Delete" }, correctAnswer: "A", subject: "Databases", difficulty: "Easy" },
  { question: "What is database replication?", options: { A: "Copying database", B: "Creating multiple copies for availability", C: "Database backup", D: "Data validation" }, correctAnswer: "B", subject: "Databases", difficulty: "Medium" },

  // Web Development (12 questions)
  { question: "What does REST stand for?", options: { A: "Representational State Transfer", B: "Remote State Transfer", C: "Representational System Transfer", D: "Remote System Transfer" }, correctAnswer: "A", subject: "Web Development", difficulty: "Easy" },
  { question: "HTTP method to update a resource?", options: { A: "GET", B: "POST", C: "PUT", D: "DELETE" }, correctAnswer: "C", subject: "Web Development", difficulty: "Easy" },
  { question: "Which is NOT a valid HTTP status code?", options: { A: "200", B: "404", C: "999", D: "500" }, correctAnswer: "C", subject: "Web Development", difficulty: "Medium" },
  { question: "What is CORS?", options: { A: "Cross-Origin Resource Sharing", B: "Cross-Origin Request Security", C: "Core Origin Resource Sharing", D: "Cross-Origin Response Security" }, correctAnswer: "A", subject: "Web Development", difficulty: "Medium" },
  { question: "What is an API?", options: { A: "Application Programming Interface", B: "Advanced Programming Interface", C: "Application Process Interface", D: "Advanced Process Interface" }, correctAnswer: "A", subject: "Web Development", difficulty: "Easy" },
  { question: "What is JSON?", options: { A: "JavaScript Object Notation", B: "Java Standard Object Notation", C: "JavaScript Oriented Notation", D: "Java Script Object Network" }, correctAnswer: "A", subject: "Web Development", difficulty: "Easy" },
  { question: "What is AJAX?", options: { A: "Asynchronous JavaScript and XML", B: "Advanced JavaScript and XML", C: "Asynchronous Java and XML", D: "Advanced Java and XML" }, correctAnswer: "A", subject: "Web Development", difficulty: "Medium" },
  { question: "What is a cookie?", options: { A: "Sweet snack", B: "Small piece of data stored by browser", C: "JavaScript function", D: "HTML element" }, correctAnswer: "B", subject: "Web Development", difficulty: "Easy" },
  { question: "What is session storage?", options: { A: "Server storage", B: "Browser storage for session duration", C: "Database storage", D: "File storage" }, correctAnswer: "B", subject: "Web Development", difficulty: "Medium" },
  { question: "What is a webhook?", options: { A: "Web fishing tool", B: "HTTP callback triggered by events", C: "Web development tool", D: "Website hook" }, correctAnswer: "B", subject: "Web Development", difficulty: "Hard" },
  { question: "What is responsive design?", options: { A: "Fast loading design", B: "Design that adapts to different screen sizes", C: "Interactive design", D: "Animated design" }, correctAnswer: "B", subject: "Web Development", difficulty: "Medium" },
  { question: "What is a CDN?", options: { A: "Content Delivery Network", B: "Central Data Network", C: "Content Distribution Network", D: "Central Delivery Network" }, correctAnswer: "A", subject: "Web Development", difficulty: "Medium" },

  // CSS (10 questions)
  { question: "CSS property to make text bold?", options: { A: "text-weight", B: "font-weight", C: "text-style", D: "font-style" }, correctAnswer: "B", subject: "CSS", difficulty: "Easy" },
  { question: "What is CSS Flexbox used for?", options: { A: "Creating animations", B: "Layout and alignment of elements", C: "Styling text", D: "Managing colors" }, correctAnswer: "B", subject: "CSS", difficulty: "Medium" },
  { question: "What is CSS Grid?", options: { A: "Table layout", B: "Two-dimensional layout system", C: "Image grid", D: "Text alignment" }, correctAnswer: "B", subject: "CSS", difficulty: "Medium" },
  { question: "What is a CSS selector?", options: { A: "Color picker", B: "Pattern to select HTML elements", C: "Style chooser", D: "Font selector" }, correctAnswer: "B", subject: "CSS", difficulty: "Easy" },
  { question: "What is CSS specificity?", options: { A: "Specific colors", B: "Rules determining which styles apply", C: "Specific fonts", D: "Style precision" }, correctAnswer: "B", subject: "CSS", difficulty: "Hard" },
  { question: "What is a CSS pseudo-class?", options: { A: "Fake class", B: "Keyword defining special state of element", C: "CSS error", D: "Hidden class" }, correctAnswer: "B", subject: "CSS", difficulty: "Medium" },
  { question: "What is CSS box model?", options: { A: "Box design", B: "Layout model with margin, border, padding, content", C: "Container model", D: "Square model" }, correctAnswer: "B", subject: "CSS", difficulty: "Medium" },
  { question: "What is CSS media query?", options: { A: "Database query", B: "Apply styles based on device characteristics", C: "Media player", D: "Image query" }, correctAnswer: "B", subject: "CSS", difficulty: "Medium" },
  { question: "What is CSS animation?", options: { A: "Moving pictures", B: "Gradual change of CSS properties over time", C: "Video playback", D: "Image transitions" }, correctAnswer: "B", subject: "CSS", difficulty: "Hard" },
  { question: "What is CSS preprocessor?", options: { A: "CSS processor", B: "Tool that extends CSS with variables and functions", C: "CSS validator", D: "CSS minifier" }, correctAnswer: "B", subject: "CSS", difficulty: "Hard" },

  // Python (8 questions)
  { question: "How to create virtual environment in Python?", options: { A: "pip", B: "venv", C: "npm", D: "yarn" }, correctAnswer: "B", subject: "Python", difficulty: "Easy" },
  { question: "What is a list comprehension?", options: { A: "Understanding lists", B: "Concise way to create lists", C: "Compressing lists", D: "Debugging technique" }, correctAnswer: "B", subject: "Python", difficulty: "Medium" },
  { question: "What is Python PEP 8?", options: { A: "Python version", B: "Style guide for Python code", C: "Python package", D: "Python error" }, correctAnswer: "B", subject: "Python", difficulty: "Medium" },
  { question: "What is a Python decorator?", options: { A: "Interior design", B: "Function that modifies another function", C: "Design pattern", D: "Code formatter" }, correctAnswer: "B", subject: "Python", difficulty: "Hard" },
  { question: "What is pip?", options: { A: "Python Installer Package", B: "Package Installer for Python", C: "Python Internet Protocol", D: "Python Interface Package" }, correctAnswer: "B", subject: "Python", difficulty: "Easy" },
  { question: "What is a Python lambda function?", options: { A: "Greek letter function", B: "Anonymous function", C: "Named function", D: "Class method" }, correctAnswer: "B", subject: "Python", difficulty: "Medium" },
  { question: "What is Python __init__ method?", options: { A: "Initialization method", B: "Constructor method", C: "Both A and B", D: "Destructor method" }, correctAnswer: "C", subject: "Python", difficulty: "Medium" },
  { question: "What is Python GIL?", options: { A: "Global Interpreter Lock", B: "General Interface Library", C: "Global Import Lock", D: "General Interpreter Library" }, correctAnswer: "A", subject: "Python", difficulty: "Hard" }
];

// Combine all questions
const allQuestions = [...techQuestions, ...additionalQuestions];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/examapp', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');
    console.log(`Starting to seed ${allQuestions.length} questions...`);

    // Clear existing questions
    await Question.deleteMany({});
    console.log('Cleared existing questions');

    // Insert all questions
    await Question.insertMany(allQuestions);
    console.log(`Successfully inserted ${allQuestions.length} questions!`);

    // Show summary by subject
    const subjects = await Question.distinct('subject');
    console.log('\n📊 Questions by subject:');
    for (const subject of subjects) {
      const count = await Question.countDocuments({ subject });
      console.log(`   ${subject}: ${count} questions`);
    }
    
    console.log(`\n🎉 Database seeded successfully with ${allQuestions.length} comprehensive tech questions!`);
    console.log('✅ All questions now have fixed 45-second timing');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
