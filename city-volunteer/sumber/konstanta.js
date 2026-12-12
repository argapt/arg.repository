const DV=[7.706,5.878,6.766,5.146,4.049,6.348,4.754,6.348,6.348,5.146,8.046,6.426,5.251],JEDA=[0,.7,.7,.6,.5,.6,.7,.6,.6,.8,.9,.7,.6];
const A=[0];{let a=.6;DV.forEach((d,i)=>{a+=JEDA[i];A.push(+a.toFixed(3));a+=d;});}
const TH=+(A[13]+DV[12]+.9).toFixed(3),DUR=+(A[13]+DV[12]+2.6).toFixed(2);   // TH = layar hitam
