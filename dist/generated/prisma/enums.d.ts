export declare const Role: {
    readonly INTERN: "INTERN";
    readonly ENGINEER: "ENGINEER";
    readonly ADMIN: "ADMIN";
};
export type Role = (typeof Role)[keyof typeof Role];
