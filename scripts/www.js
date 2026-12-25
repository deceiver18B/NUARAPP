const fs=require('fs');fs.rmSync('www',{recursive:true,force:true});fs.mkdirSync('www');
for(const f of ['index.html','manifest.webmanifest','icons'])fs.cpSync(f,'www/'+f,{recursive:true});
