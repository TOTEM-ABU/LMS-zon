const Branch = require("./branch.model");
const educationalCenter = require("./educationalCenter.model");
const Field = require("./field.model");
const Region = require("./region.model");
const Reception = require("./reception.model");
const User = require("./user.model");
const resourceCategory = require("./resourceCategory.model");
const Subject = require("./subject.model");
const Comment = require("./comment.model");
const Resource = require("./resource.model");
const Like = require("./like.model");
const fieldBra = require("./fieldBra.model");
const subjectBra = require("./subjectBra.model");
const fieldEdu = require("./fieldEdu.model");
const subjectEdu = require("./subjectEdu.model");
const Session = require("./session.model");

// --- USER ASSOCIATIONS ---
User.hasMany(Comment, { foreignKey: "userID", as: "Comments" });
Comment.belongsTo(User, { foreignKey: "userID" });

User.hasMany(Resource, { foreignKey: "userID" });
Resource.belongsTo(User, { foreignKey: "userID" });

User.hasMany(Like, { foreignKey: "userID", as: "Likes" });
Like.belongsTo(User, { foreignKey: "userID" });

User.hasMany(Reception, { foreignKey: "userID" });
Reception.belongsTo(User, { foreignKey: "userID" });

User.belongsTo(Region, { foreignKey: "regionID", as: "Region" });
Region.hasMany(User, { foreignKey: "regionID" });

// --- REGION ASSOCIATIONS ---
Region.hasMany(educationalCenter, { foreignKey: "regionID" });
educationalCenter.belongsTo(Region, { foreignKey: "regionID", as: "Region" });

Region.hasMany(Branch, { foreignKey: "regionID" });
Branch.belongsTo(Region, { foreignKey: "regionID" });

// --- EDUCATIONAL CENTER ASSOCIATIONS ---
educationalCenter.belongsToMany(Subject, {
  through: subjectEdu,
  foreignKey: "educationalCenterId",
  otherKey: "subjectId",
  as: "Subjects",
});
Subject.belongsToMany(educationalCenter, {
  through: subjectEdu,
  foreignKey: "subjectId",
  otherKey: "educationalCenterId",
});

educationalCenter.belongsToMany(Field, {
  through: fieldEdu,
  foreignKey: "educationalCenterId",
  otherKey: "fieldId",
  as: "Fields",
});
Field.belongsToMany(educationalCenter, {
  through: fieldEdu,
  foreignKey: "fieldId",
  otherKey: "educationalCenterId",
});

educationalCenter.hasMany(Like, {
  foreignKey: "educationalCenterID",
  as: "Likes",
});
Like.belongsTo(educationalCenter, {
  foreignKey: "educationalCenterID",
  as: "EducationalCenter",
});

educationalCenter.hasMany(Comment, {
  foreignKey: "educationalCenterID",
  as: "Comments",
});
Comment.belongsTo(educationalCenter, {
  foreignKey: "educationalCenterID",
  as: "EducationalCenter",
});

educationalCenter.hasMany(Reception, { foreignKey: "educationalCenterID" });
Reception.belongsTo(educationalCenter, {
  foreignKey: "educationalCenterID",
  as: "EducationalCenter",
});

educationalCenter.hasMany(Branch, {
  foreignKey: "educationalCenterID",
  as: "branches",
});
Branch.belongsTo(educationalCenter, {
  foreignKey: "educationalCenterID",
  as: "EducationalCenter",
});

// --- BRANCH ASSOCIATIONS ---
Branch.belongsToMany(Subject, {
  through: subjectBra,
  foreignKey: "branchId",
  otherKey: "subjectId",
  as: "Subjects",
});
Subject.belongsToMany(Branch, {
  through: subjectBra,
  foreignKey: "subjectId",
  otherKey: "branchId",
});

Branch.belongsToMany(Field, {
  through: fieldBra,
  foreignKey: "branchId",
  otherKey: "fieldId",
  as: "Fields",
});
Field.belongsToMany(Branch, {
  through: fieldBra,
  foreignKey: "fieldId",
  otherKey: "branchId",
});

Branch.hasMany(Reception, { foreignKey: "branchID" });
Reception.belongsTo(Branch, { foreignKey: "branchID", as: "Branch" });

// --- RESOURCE ASSOCIATIONS ---
Resource.belongsTo(resourceCategory, { foreignKey: "resourceCategoryID" });
resourceCategory.hasMany(Resource, { foreignKey: "resourceCategoryID" });

module.exports = {
  User,
  Comment,
  Resource,
  Like,
  Reception,
  Branch,
  educationalCenter,
  Region,
  Field,
  resourceCategory,
  Subject,
  Session,
};
