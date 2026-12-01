import React, { useEffect } from "react";
import styled from "styled-components";
import {  Chart as ChartJS, defaults} from "chart.js/auto";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import axios from "../../../Service/axios";
import { artData, dummyData } from "../data/analysisData";
import "./analysis.css";
import { numberData } from "../data/analysisData";
import { useProductContext } from "../../../Service/contextApi/ProductProvider";
import { nature } from "../../../assets/dashboard/category";



defaults.maintainAspectRatio = false;
defaults.responsive = true;

defaults.plugins.title.display = true;
defaults.plugins.title.align = "start";
defaults.plugins.title.font = {
  size: 30,
};
defaults.plugins.title.color = "black";
const Analytics = () => {

  const sales = {
    label:"Sale",
    value:0
  } 
  const auction = {
    label:"Auction",
    value:0
  }
  const live = {
    label:"Live",
    value:0
  }
  const upcoming = {
    label:"Upcoming",
    value:0
  }
  const ended = {
    label:"Ended",
    value:0
  }

  const modern = {
    label:"Modern",
    Auction:0,
    Sale:0
  }
  const portrait = {
    label:"Portrait",
    Auction:0,
    Sale:0
  }
  const penAndInk = {
    label:"Pen and Ink",
    Auction:0,
    Sale:0
  }
  const ancient = {
    label:"Ancient",
    Auction:0,
    Sale:0
  }
  const oil= {
    label:"Oil on Canvas",
    Auction:0,
    Sale:0
  }
  const Nature = {
    label:"Nature",
    Auction:0,
    Sale:0
  }
  const digital = {
    label:"Digital Paint",
    Auction:0,
    Sale:0
  }
  const landscape = {
    label:"Landscape",
    Auction:0,
    Sale:0
  }
  const { allAuctions, products, fetchArtworks, fetchAllAuctions } = useProductContext();

  for (let i = 0; i < products.length; i++) {
    if (products[i].artClass == "Sale") {
      sales.value += 1;

    } else if (products[i].artClass == "Auction") {
      auction.value += 1;
    }
  }

  for(let i = 0; i < allAuctions.length; i++){
    if(allAuctions[i].status == "Live"){
      live.value += 1;
    }else if(allAuctions[i].status == "Upcoming"){
      upcoming.value += 1;
    }else if(allAuctions[i].status == "Ended"){
      ended.value += 1;
    }
  }

  for(let i = 0; i < products.length;i++){
    if(products[i].category == "Landscape"){
      landscape[products[i].artClass] += 1
    }else if(products[i].category == "Modern"){
      modern[products[i].artClass] += 1
    }else if(products[i].category == "Portrait"){
      portrait[products[i].artClass] += 1
    }else if(products[i].category == "Oil on Canvas"){
      oil[products[i].artClass] += 1
    }else if(products[i].category == "Digital Paint"){
      digital[products[i].artClass] += 1
    }else if(products[i].category == "Ancient"){
      ancient[products[i].artClass] += 1
    }else if(products[i].category == "Pen and Ink"){
      penAndInk[products[i].artClass] += 1
    }else if(products[i].category == "Nature"){
      Nature[products[i].artClass] += 1
    }
  }
  products.map((data,i) => { return Object.assign({}, { ["label"]: data.artClass,  }) });
  const status = [live, upcoming, ended];
  const arts = [sales, auction];
  const category = [oil,penAndInk,Nature,digital,portrait,landscape,ancient,modern]

  useEffect(() => {
    void fetchArtworks();
    void fetchAllAuctions();
  }, [fetchArtworks, fetchAllAuctions]);
  return (
    <>
    
      <h1 style={{textAlign:"center"}}>Visual Representation of the arts ( Work in Progress)</h1>
    <div className="App">
      <div className="dataCard revenueCard">
      <Bar
          data={{
            labels: category.map((data) => data.label),
            datasets: [
              {
                label: "Auction",
                data: category.map((data) => data.Auction),
                backgroundColor: [
                  "rgba(253, 135, 135, 0.8)",
                ],
                borderRadius: 5,
              },
              {
                label: "Sale",
                data: category.map((data) => data.Sale),
                backgroundColor: [
                  "rgba(43, 63, 229, 0.8)",  
                ],
                borderRadius: 5,
              },
            ],
          }}
          options={{
            plugins: {
              title: {
                text: "Availability by Category",
              },
            },
          }}
        />
      </div>
      <div className="dataCard customerCard">
        <Bar
          data={{
            labels: status.map((data) => data.label),
            datasets: [
              {
                label: "Art",
                data: status.map((data) => data.value),
                backgroundColor: [
                  "rgba(42, 190, 87, 0.8)",
                ],
                borderRadius: 5,
              },
            ],
          }}
          options={{
            plugins: {
              title: {
                text: "Auction Status",
              },
            },
          }}
        />
      </div>

      <div className="dataCard categoryCard">
        <Doughnut
          data={{
            labels: arts.map((data) => data.label),
            datasets: [
              {
                label: "Arts",
                data: arts.map((data) => data.value),
                backgroundColor: [
                  "rgba(43, 63, 229, 0.8)",
                  "rgba(250, 192, 19, 0.8)",
                  "rgba(253, 135, 135, 0.8)",
                ],
                borderColor: [
                  "rgba(43, 63, 229, 0.8)",
                  "rgba(250, 192, 19, 0.8)",
                  "rgba(253, 135, 135, 0.8)",
                ],
              },
            ],
          }}
          options={{
            plugins: {
              title: {
                text: "Total Arts",
              },
            },
          }}
        />
      </div>

    </div>
    </>
  );
};

export default Analytics;


