export function isValidUserData(data) {
    const { username, age, hobbies } = data;
    if (
        !username || !age || !hobbies ||
        typeof username !== 'string' ||
        typeof age !== 'number' ||
        !Array.isArray(hobbies) ||
        !hobbies.every(h => typeof h === 'string')
    ) return false;
    return true;
}   