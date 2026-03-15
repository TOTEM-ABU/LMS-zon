const {
  User,
  Reception,
  Branch,
  educationalCenter,
} = require("./models/index.model");

async function check() {
  try {
    const users = await User.findAll();
    console.log("--- USERS ---");
    users.forEach((u) =>
      console.log(`ID: ${u.id}, Name: ${u.fullName}, Avatar: ${u.avatar}`),
    );

    const receptions = await Reception.findAll();
    console.log("--- RECEPTIONS ---");
    receptions.forEach((r) =>
      console.log(
        `ID: ${r.id}, UserID: ${r.userID}, BranchID: ${r.branchID}, Status: ${r.status}`,
      ),
    );

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

check();
