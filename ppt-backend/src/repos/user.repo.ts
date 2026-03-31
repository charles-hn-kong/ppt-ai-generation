import db from "../db";
import { UserRow } from "../types/user.type";
import { createDataForDB } from "../utils/dbUtil";

export const findUserByOpenidHash = (openidHash: string): UserRow | undefined => {
    if (!openidHash) {
        return;
    }

    const stmt = db.prepare('select * from users where open_id_hash = ?');
    return stmt.get(openidHash) as UserRow;
}

export const findUserById = (id: number): UserRow | undefined => {
    if (!id) {
        return;
    }

    const stmt = db.prepare('select * from users where id = ?');
    return stmt.get(id) as UserRow;
}

export const createUser = (userRow: UserRow): UserRow | undefined => {
    if (!userRow) {
        return undefined;
    }

    const stmtData = createDataForDB('users', userRow);
    if (!stmtData) {
        return undefined;
    }

    const {sql, values} = stmtData;
    const stmt = db.prepare(sql);
    const info = stmt.run(...values);
    const findUserRow = findUserById(info.lastInsertRowid as number);
    return findUserRow;
}