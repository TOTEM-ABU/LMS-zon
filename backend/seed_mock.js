const {
  Branch,
  educationalCenter,
  Subject,
  Field,
  resourceCategory,
  Resource,
  Region,
  User,
} = require("./models/index.model");
const bcrypt = require("bcrypt");

async function seed() {
  try {
    console.log("Starting full data reconstruction...");

    // 1. Create a Default Admin User for Seeding Dependencies
    const hashedPassword = await bcrypt.hash("admin123", 10);
    const [adminUser, adminCreated] = await User.findOrCreate({
      where: { email: "admin@educenter.uz" },
      defaults: {
        fullName: "System Admin",
        email: "admin@educenter.uz",
        password: hashedPassword,
        phone: "+998901234567",
        role: "Admin",
        yearOfBirth: 1990,
        avatar: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
        regionID: 1,
        status: "Active",
      },
    });
    console.log(
      `${adminCreated ? "Created" : "Found"} Admin User (ID: ${adminUser.id})`,
    );

    // 2. Get or Create Region
    let region = await Region.findByPk(1);
    if (!region) {
      region = await Region.create({ id: 1, name: "Tashkent" });
    }

    // 3. Create Educational Centers
    const centersData = [
      {
        name: "Najot Ta'lim",
        address: "Toshkent, Chilonzor tumani",
        phone: "+998 71 200 11 23",
        image:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000",
        regionID: 1,
        createdBy: adminUser.id,
      },
      {
        name: "PDP Academy",
        address: "Toshkent, Shayxontohur tumani",
        phone: "+998 78 777 47 47",
        image:
          "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1000",
        regionID: 1,
        createdBy: adminUser.id,
      },
    ];

    for (const cData of centersData) {
      const [center, created] = await educationalCenter.findOrCreate({
        where: { name: cData.name },
        defaults: cData,
      });
      console.log(`${created ? "Created" : "Found"} center: ${center.name}`);
    }

    // 4. Create Subjects and Fields if they don't exist
    const subData = [
      {
        name: "Node.js",
        image:
          "https://cdn.iconscout.com/icon/free/png-256/node-js-1174925.png",
      },
      {
        name: "React",
        image: "https://cdn.iconscout.com/icon/free/png-256/react-226053.png",
      },
      {
        name: "IELTS",
        image:
          "https://cdn.iconscout.com/icon/free/png-256/ielts-3628796-3030013.png",
      },
    ];
    for (const s of subData)
      await Subject.findOrCreate({ where: { name: s.name }, defaults: s });

    const fieldData = [
      {
        name: "Back-end",
        image:
          "https://cdn.iconscout.com/icon/free/png-256/backend-3628795-3030012.png",
      },
      {
        name: "Front-end",
        image:
          "https://cdn.iconscout.com/icon/free/png-256/frontend-3628794-3030011.png",
      },
      {
        name: "English",
        image:
          "https://cdn.iconscout.com/icon/free/png-256/english-3628793-3030010.png",
      },
    ];
    for (const f of fieldData)
      await Field.findOrCreate({ where: { name: f.name }, defaults: f });

    // 5. Create Branches for all centers
    const allCenters = await educationalCenter.findAll();
    const subjects = await Subject.findAll();
    const fields = await Field.findAll();

    const branchNames = ["Yunusobod", "Chilonzor", "Mirzo Ulugbek"];

    for (const center of allCenters) {
      for (const bName of branchNames) {
        const fullBranchName = `${center.name} - ${bName} Filiali`;
        const [branch, created] = await Branch.findOrCreate({
          where: { name: fullBranchName },
          defaults: {
            name: fullBranchName,
            address: `${center.address}, ${bName} tumani`,
            phone: center.phone,
            image: center.image,
            educationalCenterID: center.id,
            regionID: 1,
          },
        });

        if (created || (await branch.countSubjects()) === 0) {
          console.log(`Setting up branch: ${branch.name}`);
          if (subjects.length > 0) await branch.addSubjects(subjects);
          if (fields.length > 0) await branch.addFields(fields);
        }
      }
    }

    // 6. Create Resource Categories
    const categoriesData = [
      {
        name: "Dasturlash",
        image:
          "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=1000",
      },
      {
        name: "Ingliz tili",
        image:
          "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=1000",
      },
      {
        name: "Matematika",
        image:
          "https://images.unsplash.com/photo-1509228468518-180dd48a542f?auto=format&fit=crop&q=80&w=1000",
      },
    ];

    for (const catData of categoriesData) {
      const [category, created] = await resourceCategory.findOrCreate({
        where: { name: catData.name },
        defaults: catData,
      });
      console.log(
        `${created ? "Created" : "Found"} category: ${category.name}`,
      );
    }

    // 7. Create Resources
    const allCategories = await resourceCategory.findAll();
    const resourcesData = [
      {
        name: "Node.js Guide",
        desc: "Best guide for backend developers",
        media: "https://example.com/node.pdf",
        img: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&q=80&w=1000",
      },
      {
        name: "React Patterns",
        desc: "Modern frontend techniques",
        media: "https://example.com/react.pdf",
        img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1000",
      },
      {
        name: "IELTS Vocabulary",
        desc: "Boost your score with top words",
        media: "https://example.com/ielts.pdf",
        img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000",
      },
    ];

    for (let i = 0; i < resourcesData.length; i++) {
      const rData = resourcesData[i];
      const category = allCategories[i % allCategories.length];
      const [res, rCreated] = await Resource.findOrCreate({
        where: { name: rData.name },
        defaults: {
          name: rData.name,
          description: rData.desc,
          media: rData.media,
          image: rData.img,
          categoryID: category.id,
          userID: adminUser.id,
        },
      });
      console.log(`${rCreated ? "Created" : "Found"} resource: ${res.name}`);
    }

    console.log("🟢 SEEDING COMPLETED SUCCESSFULLY!");
    process.exit(0);
  } catch (err) {
    console.error("🔴 Seeding error:", err);
    process.exit(1);
  }
}

seed();
