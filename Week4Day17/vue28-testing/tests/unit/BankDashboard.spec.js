//import { mount } from "@vue/test-utils";
import BankDashboard from "@/components/BankDashboard.vue";
const { mount } = require("@vue/test-utils");
describe("BankDashboard.vue", () => {
  it("renders account holder and balance", () => {
    const wrapper = mount(BankDashboard, {
      props: { accountHolder: "Sagar B V", balance: 5000 },
    });
    expect(wrapper.text()).toContain("Sagar B V");
    expect(wrapper.text()).toContain("₹5000");
  });
// test the deposit()
  it("emits updated balance on deposit", async () => {
    const wrapper = mount(BankDashboard, {
      props: { accountHolder: "Sagar B V", balance: 5000 },
    });

    await wrapper.find("button").trigger("click"); // Deposit button
    expect(wrapper.emitted()["update-balance"][0]).toEqual([6000]);
  });
// test the withdraw()
  it("emits updated balance on withdraw", async () => {
    const wrapper = mount(BankDashboard, {
      props: { accountHolder: "Sagar B V", balance: 5000 },
    });

    await wrapper.findAll("button")[1].trigger("click"); // Withdraw button
    expect(wrapper.emitted()["update-balance"][0]).toEqual([4500]);
  });

  it("emits error when withdrawing more than balance", async () => {
    const wrapper = mount(BankDashboard, {
      props: { accountHolder: "Sagar B V", balance: 400 },
    });

    await wrapper.findAll("button")[1].trigger("click"); // Withdraw ₹500
    expect(wrapper.emitted()["error"][0]).toEqual(["Insufficient balance!"]);
  });
});