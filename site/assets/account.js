/* The page /account: create an account, log in, log out and delete the account. */
import { forgetAccount, getProgress, request, useAccount } from "./progress.js";

export async function startAccount(root, strings) {
  const forms = root.querySelector(".account-forms");
  const home = root.querySelector(".account-home");
  const explain = (error) => strings.accountErrors[error.code] ?? strings.accountErrors.OTHER;

  function show(name) {
    forms.hidden = name !== null;
    home.hidden = name === null;
    home.querySelector(".account-name").textContent = name ?? "";
  }

  // What was learned in this browser before is added to the account.
  async function enter(account) {
    const { lessons, quizzes } = getProgress();
    useAccount(account);
    if (lessons.size > 0 || Object.keys(quizzes).length > 0) {
      useAccount(await request("progress", "PUT", { lessons: [...lessons], quizzes }));
    }
    show(account.name);
    home.querySelector("h2").focus();
  }

  const actions = {
    login: async (values) => enter(await request("session", "POST", values)),
    register: async (values) => enter(await request("account", "POST", values)),
    delete: async (values) => {
      await request("account", "DELETE", values);
      forgetAccount();
      show(null);
    },
  };

  for (const form of root.querySelectorAll("form")) {
    const problem = form.querySelector(".form-error");
    const button = form.querySelector("button");
    const label = button.textContent;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      problem.hidden = true;
      button.disabled = true;
      button.textContent = strings.sending;
      try {
        await actions[form.dataset.action](Object.fromEntries(new FormData(form)));
        form.reset();
      } catch (error) {
        problem.textContent = explain(error);
        problem.hidden = false;
      }
      button.disabled = false;
      button.textContent = label;
    });
  }

  const logoutProblem = home.querySelector(".logout-error");
  home.querySelector(".logout").addEventListener("click", async () => {
    logoutProblem.hidden = true;
    try {
      await request("session", "DELETE");
      forgetAccount();
      show(null);
    } catch (error) {
      // The login still works then, so don't claim that it has ended.
      logoutProblem.textContent = explain(error);
      logoutProblem.hidden = false;
    }
  });

  const { name } = getProgress();
  if (!name) return show(null);
  try {
    show((await request("session")).name);
  } catch (error) {
    show(error.status === 401 ? null : name);
  }
}
