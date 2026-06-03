using { Map.db } from '../db/Schema';

service MappingSrv {
    entity MappingA as projection on db.LocMappingViewA;
     action createMapping(
        factoryNumber : String,
        locFr         : String,
        locfrType     : String,
        locTo         : String,
        loctoType     : String
    ) returns String;  

    action updateMapping(
    factoryNumber : String,
    locFr         : String,
    locfrType     : String,
    locTo         : String,
    loctoType     : String
    ) returns String;

    action deleteMapping(
    factoryNumber : String,
    locFr         : String,
    locfrType     : String
) returns String;
}
