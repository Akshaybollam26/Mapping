const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    this.on('createMapping', async (req) => {

        const db = await cds.connect.to('db');

        await db.run(`
            CALL "Map.db::mapping"(
                'INSERT',
                '${req.data.factoryNumber}',
                '${req.data.locFr}',
                '${req.data.locfrType}',
                '${req.data.locTo}',
                '${req.data.loctoType}'
            )
        `);

        return 'Inserted Successfully';

    });
    this.on('updateMapping', async (req) => {

    const db = await cds.connect.to('db');

    await db.run(`
        CALL "Map.db::mappingA"(
            'UPDATE',
            '${req.data.factoryNumber}',
            '${req.data.locFr}',
            '${req.data.locfrType}',
            '${req.data.locTo}',
            '${req.data.loctoType}'
        )
    `);

    return 'Updated Successfully';

});

this.on('deleteMapping', async (req) => {

    const db = await cds.connect.to('db');

    await db.run(`
        CALL "Map.db::mappingA"(
            'DELETE',
            '${req.data.factoryNumber}',
            '${req.data.locFr}',
            '${req.data.locfrType}',
            '',
            ''
        )
    `);

    return 'Deleted Successfully';

});

});

