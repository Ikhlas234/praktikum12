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
        Genre.belongsToMany(models.Komik,{
            through:'Komik_Genres',
            foreignKey:'genre_id',
            otherKey:'komik_id',
            as:'komiks'
        });
    };
    return Genre;
};
