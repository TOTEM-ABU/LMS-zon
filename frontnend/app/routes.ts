import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("login", "routes/login.tsx"),
  route("register", "routes/register.tsx"),
  route("verify-otp", "routes/verify-otp.tsx"),
  route("profile", "routes/profile.tsx"),
  route("my-courses", "routes/my-courses.tsx"),
  route("courses", "routes/courses.tsx"),
  route("courses/:id", "routes/courses.$id.tsx"),
  route("enroll/:centerId/:branchId", "routes/enroll.$centerId.$branchId.tsx"),
  route("resources", "routes/resources.tsx"),
  route("about", "routes/about.tsx"),
  route("admin-dashboard", "routes/admin-dashboard.tsx"),
] satisfies RouteConfig;
