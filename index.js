import express from "express";
import bodyParser from "body-parser";
import { RestClient } from "@signalwire/compatibility-api";
import "dotenv/config";




const app = express();
const port = 3000;
const token= process.env.SW_TOKEN;
const space= process.env.SW_SPACE;
const projectID= process.env.SW_PROJECT;
const number = process.env.SW_NUMBER;
const personalNum = process.env.PERSONAL_NUMBER;

const brandUrl = `https://${space}/api/relay/rest/registry/beta/brands`;
const messagingUrl = 'https://coding-4-life-corp.signalwire.com/api/messaging/logs';
const credentials =btoa(`${projectID}:${token}`);
const options = {method: 'GET', headers: {Authorization: `Basic ${credentials}`}};

const client = new RestClient(
    projectID,
    token, 
    {signalwireSpaceUrl: space}
)
app.use(bodyParser.urlencoded({extended:true}));

app.use(express.static("public"));
app.set('view engine', 'ejs');

app.get("/", async (req, res) => {
    const { rows, total } = await getMessageData();
    res.render("report", { brandName, rows, total, formatCurrency });
});

async function getBrandData() {
    const response = await fetch(brandUrl, options);
    const data = await response.json();

    return {
        brandID: data.data[1].id,
        brandName: data.data[1].name
    };
}

const { brandID, brandName } = await getBrandData();

console.log(brandID);
console.log(brandName);

async function getMessageData() {
    const response = await fetch(messagingUrl, options);
    const data = await response.json();

    const rows = data.data.map(message => {
        const detail = message.charge_details[0];
        return {
            description: detail.description,
            charge: Number(detail.charge)
        };
    });

    const total = rows.reduce((sum, row) => sum + row.charge, 0);

    return { rows, total };
}

function formatCurrency(amount) {
    return `$${amount.toFixed(4)}`;
}





app.listen(port, () => {
    console.log(`Listening on port ${port}...`);
})
