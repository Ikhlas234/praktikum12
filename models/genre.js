module.exports=(sequelize,DataTypes)=>{

    const Genre=sequelize.define('Genre',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        nama:{
            type:DataTypes.STRING,
            allowNull:false
        },
        deskripsi:{
            type:DataTypes.STRING,
            allowNull:false
        }
    },{
        tableName:'genres',
        timestamps:false
    });
    Genre.associate=(models)=>{
        
