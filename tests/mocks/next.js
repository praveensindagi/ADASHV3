export const cookies = async () => ({ get: () => undefined });
export const headers = async () => new Headers();
export const redirect = (to) => { throw new Error("redirect:" + to); };
