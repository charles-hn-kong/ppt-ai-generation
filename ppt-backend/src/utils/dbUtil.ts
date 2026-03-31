export const createDataForDB = (table: string, data: Record<string, any>): {sql: string, values: any[]} | undefined => {
    if (!table || !data) {
        return undefined;
    }

    const keys = Object.keys(data);
    const column = keys.join(', ');
    const values = keys.map(f => data[f]);
    const placeholders = values.map(() => '?').join(', ');
    const sql = `insert into ${table} (${column}) values (${placeholders})`;
    return {sql, values};
}