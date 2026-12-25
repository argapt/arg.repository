const DV=[7.314,5.956,6.531,6.766,5.068,4.911,6.191,5.721,7.628,8.202,6.191,3.788,3.161],JEDA=[0,.7,.7,.6,.6,.6,.6,.7,.6,.6,.7,.8,.9];
const A=[0];{let a=.6;DV.forEach((d,i)=>{a+=JEDA[i];A.push(+a.toFixed(3));a+=d;});}
const TH=+(A[13]+DV[12]+1.1).toFixed(3),DUR=+(A[13]+DV[12]+2.8).toFixed(2);   // TH = layar hitam
