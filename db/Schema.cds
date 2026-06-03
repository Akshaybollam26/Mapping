namespace Map.db;

entity recordsA{
    key id : String;
    key name : String;
    key name_id : String;

}

entity MappingA {
        key factoryNumber : String(20);
            key locFr         : String(20);
                key locfrType     : String(1);
                        locTo         : String(20);
                                loctoType     : String(1);
}
view LocMappingViewA as
    select
        key factoryNumber,
        key locFr,
        key locfrType,
            locTo,
        loctoType
    from MappingA;