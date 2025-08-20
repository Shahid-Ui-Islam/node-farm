const fs = require("fs");
const http = require("http");
const { json } = require("stream/consumers");
const url = require("url");
const slugify = require("slugify");
// fs.readFile("./txt/start.txt", "utf-8", (err, data) => {
//   fs.readFile(`./txt/${data}.txt`, "utf-8", (err, data1) => {
//     console.log(data1);
//     fs.readFile("./txt/append.txt", "utf-8", (err, data2) => {
//       console.log(data2);
//       fs.writeFile("./txt/final.txt", `${data1}\n${data2}`, "utf-8", (err) => {
//         console.log("your file has been writen");
//       });
//     });
//   });
// });
const replaceTemplate = (temp, product) => {
  let output = temp.replace(/{%PRODUCTNAME%}/g, product.productName);
  output = output.replace(/{%IMAGE%}/g, product.image);
  output = output.replace(/{%PRICE%}/g, product.price);
  output = output.replace(/{%FROM%}/g, product.from);
  output = output.replace(/{%NUTRIENTS%}/g, product.nutrients);
  output = output.replace(/{%QUANTITY%}/g, product.quantity);
  output = output.replace(/{%DESCRIPTION%}/g, product.description);
  output = output.replace(/{%ID%}/g, product.id);
  if (!product.organic)
    output = output.replace(/{%NOT_ORGANIC%}/g, "not-organic");
  return output;
};
const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");
const temp = fs.readFileSync(`${__dirname}/templates/overview.html`, "utf-8");
const temProducts = fs.readFileSync(
  `${__dirname}/templates/product.html`,
  "utf-8"
);
const tempCard = fs.readFileSync(
  `${__dirname}/templates/template-card.html`,
  "utf-8"
);
const dataObj = JSON.parse(data);
// const slug=dataObj.map(el=>slugify(el.productName,{lower:true}));

//SERVER
const server = http.createServer((req, res) => {
  const { query, pathname } = url.parse(req.url, true);
  //overview
  if (pathname === "/" || pathname === "/overview") {
    res.writeHead(200, {
      "Content-type": "text/html",
    });
    const cardsHtml = dataObj
      .map((el) => replaceTemplate(tempCard, el))
      .join("");
    const output = temp.replace("{%PRODUCT_CARDS%}", cardsHtml);
    res.end(output);
  }
  //product page
  else if (pathname === "/product") {
    res.writeHead(200, {
      "Content-type": "text/html",
    });
    const product = dataObj[query.id];
    const output = replaceTemplate(temProducts, product);
    res.end(output);
  }
  //api
  //not found
  else {
    res.writeHead(404, {
      "Content-type": "text/html",
    });
    res.end("page not found");
  }
});
server.listen(8000, "127.0.0.1", () => {
  console.log("listening to request on part 8000");
});
