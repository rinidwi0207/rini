const db = require("../config/db");

exports.getAllDosen=(req,res)=>{
 let {prodi,gender,sort,order,page,limit}=req.query;
 let q="SELECT * FROM dosen WHERE 1=1";
 if(prodi) q+=` AND prodi='${prodi}'`;
 if(gender) q+=` AND gender='${gender}'`;
 sort=sort||"nama_dosen"; order=order||"ASC";
 q+=` ORDER BY ${sort} ${order}`;
 const l=Number(limit)||10; const p=Number(page)||1;
 const offset=(p-1)*l;
 q+=` LIMIT ${l} OFFSET ${offset}`;
 db.query(q,(e,r)=>{if(e) throw e; res.json(r);});
};

exports.getDosenById=(req,res)=>{
 db.query("SELECT * FROM dosen WHERE nidn=?",[req.params.nidn],(e,r)=>{
  if(e) throw e; res.json(r[0]);
 });
};

exports.createDosen=(req,res)=>{
 db.query("INSERT INTO dosen SET ?",req.body,(e)=>{
  if(e) throw e; res.json({message:"Data dosen ditambahkan"});
 });
};

exports.updateDosen=(req,res)=>{
 db.query("UPDATE dosen SET ? WHERE nidn=?",[req.body,req.params.nidn],(e)=>{
  if(e) throw e; res.json({message:"Data dosen diupdate"});
 });
};

exports.deleteDosen=(req,res)=>{
 db.query("DELETE FROM dosen WHERE nidn=?",[req.params.nidn],(e)=>{
  if(e) throw e; res.json({message:"Data dosen dihapus"});
 });
};