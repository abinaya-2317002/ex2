js
CopyEdit
const express = require(&#39;express&#39;);
const bodyParser = require(&#39;body-parser&#39;);
const cors = require(&#39;cors&#39;);
const itemRoutes = require(&#39;./routes/itemRoutes&#39;);
const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(&#39;/api/items&#39;, itemRoutes);
app.listen(5000, () =&gt; console.log(&#39;Server running on port 5000&#39;));