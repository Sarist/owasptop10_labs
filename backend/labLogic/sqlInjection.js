// Mock database of users
const mockUsers = [
  { id: 1, email: "user@email.com", password: "securePass123", balance: 8266, name: "John Doe" },
  { id: 2, email: "admin@bank.com", password: "admin2024", balance: 50000, name: "Admin User" },
  { id: 3, email: "alice@example.com", password: "alice456", balance: 12450, name: "Alice Smith" }
];

function simulateSQL(email, password) {
  // Construct the vulnerable SQL query
  const query = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;

  let logs = [];
  let querySteps = [];
  
  // Step 1: Application initialization
  logs.push("🔷 Application initialized. User is attempting to login...");
  querySteps.push({
    step: 1,
    description: "Receiving user input",
    detail: `Email: "${email}", Password: "${password}"`
  });

  // Step 2: Query construction
  logs.push(`🔷 Constructing SQL query with user input...`);
  querySteps.push({
    step: 2,
    description: "Building SQL query",
    detail: "Concatenating user input directly into SQL string (VULNERABLE!)"
  });

  // Step 3: Analyze the query for injection
  let authBypassed = false;
  let attackType = null;
  let reason = "Invalid credentials";
  let loggedInUser = null;

  // Check for various SQL injection patterns
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.includes("or 1=1") || lowerQuery.includes("or '1'='1") || 
      lowerQuery.includes("or true") || lowerQuery.includes("or 1")) {
    authBypassed = true;
    attackType = "OR-based SQL Injection";
    reason = "SQL condition manipulated to always be TRUE";
    logs.push("⚠️ SQL Injection detected: OR-based condition bypass");
    logs.push(`🔓 The condition 'OR 1=1' makes the WHERE clause always TRUE`);
    loggedInUser = mockUsers[0]; // First user in database
  } 
  else if (lowerQuery.includes("--") || lowerQuery.includes("#") || lowerQuery.includes("/*")) {
    authBypassed = true;
    attackType = "Comment-based SQL Injection";
    reason = "Password check commented out";
    logs.push("⚠️ SQL Injection detected: Comment-based bypass");
    logs.push(`🔓 SQL comment (--) removed the password check from query`);
    loggedInUser = mockUsers[0];
  }
  else if (lowerQuery.includes("' or '")) {
    authBypassed = true;
    attackType = "String-based SQL Injection";
    reason = "String manipulation bypass";
    logs.push("⚠️ SQL Injection detected: String manipulation");
    logs.push(`🔓 String concatenation created always-true condition`);
    loggedInUser = mockUsers[0];
  }
  else {
    // Check for valid credentials
    const validUser = mockUsers.find(u => u.email === email && u.password === password);
    if (validUser) {
      authBypassed = true;
      attackType = null;
      reason = "Valid credentials provided";
      logs.push("✅ Valid credentials found in database");
      loggedInUser = validUser;
    } else {
      logs.push("❌ No matching user found in database");
      logs.push("🔒 Authentication failed");
    }
  }

  // Step 4: Query execution simulation
  querySteps.push({
    step: 3,
    description: "Executing SQL query",
    detail: authBypassed ? "Query returns user data" : "Query returns empty result"
  });

  // Step 5: Result
  if (authBypassed && attackType) {
    logs.push(`✅ Authentication bypassed using ${attackType}`);
    logs.push(`👤 Logging in user: ${loggedInUser.email}`);
  } else if (authBypassed && !attackType) {
    logs.push(`✅ Authentication successful`);
    logs.push(`👤 Logging in user: ${loggedInUser.email}`);
  }

  querySteps.push({
    step: 4,
    description: "Authentication result",
    detail: authBypassed ? `SUCCESS - Logged in as ${loggedInUser.email}` : "FAILED - Access denied"
  });

  return {
    userInput: { email, password },
    generatedQuery: query,
    logs,
    querySteps,
    auth: authBypassed ? "SUCCESS" : "FAILED",
    reason,
    attackType,
    isVulnerable: attackType !== null,
    user: authBypassed ? {
      email: loggedInUser.email,
      name: loggedInUser.name,
      balance: loggedInUser.balance,
      accountNumber: `****${loggedInUser.id.toString().padStart(4, '0')}`
    } : null,
  };
}

module.exports = simulateSQL;
