let currentAccount: string | null = null;

export function setCurrentAccount(account: string | null) {
  currentAccount = account;
}

export function getCurrentAccount() {
  return currentAccount;
}