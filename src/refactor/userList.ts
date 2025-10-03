// Code volontairement peu typé et peu lisible.
// Objectif: demander à un agent IA un refactoring, puis faire votre propre refactor,
// et comparer (types, noms, séparation des responsabilités, immutabilité, perfs).

interface User {
    name: string;
    age: number;
}

interface UserListProps {
    users: ReadonlyArray<User>;
}

interface UserListResult {
    title: string;
    count: number;
    averageAge: number;
    lines: string[];
}

function formatUserLine(user: User, index: number): string {
    return `${index + 1}. ${user.name} - ${user.age} years old`;
}

function computeUserListSummary(users: ReadonlyArray<User>): UserListResult {
    let totalAge = 0;
    const lines = users.map((user, idx) => {
        totalAge += user.age;
        return formatUserLine(user, idx);
    });
    const averageAge = users.length > 0 ? totalAge / users.length : 0;
    return Object.freeze({
        title: "USERS",
        count: users.length,
        averageAge,
        lines
    });
}

export function Comp(props: UserListProps): UserListResult {
    return computeUserListSummary(props.users);
}

// Exemple d'entrée attendue:
// Comp({ users: [{ name: "Alice", age: 22 }, { name: "Bob", age: 30 }] })

