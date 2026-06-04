import { superAdminLogin } from "../../api/superAdmin/superAdminLogin";

describe("Super Admin Login flow", () => {
  let adminToken: string;

  // Super admin logs in
  test("Super Admin login", async () => {
    try {
      const superAdminLoginResponse = await superAdminLogin();
      adminToken = superAdminLoginResponse.data.accessToken;
      expect(adminToken).not.toBe(null);
      expect(superAdminLoginResponse.message).toBe("Success.");
    } catch (error) {
      console.log(error);
      expect(error).toBe(null);
    }
  });
});
