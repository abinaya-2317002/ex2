js
CopyEdit
const mysql = require(&#39;mysql2&#39;);
const db = mysql.createConnection({
host: &#39;localhost&#39;,
port: 3307, // change to your MySQL port if not default 3306
user: &#39;root&#39;,
password: &#39;your_password&#39;,
database: &#39;labdb&#39;
});
db.connect(err =&gt; {
if (err) throw err;
console.log(&#39;MySQL Connected&#39;);
});
module.exports = db;