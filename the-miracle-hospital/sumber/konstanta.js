const DV=[6.687,6.269,5.407,6.844,5.146,6.531,4.911,4.598,6.922,5.799],JEDA=[0,.7,.6,.7,.8,.8,.7,.6,.5,.9];
const A=[0];{let a=.6;DV.forEach((d,i)=>{a+=JEDA[i];A.push(+a.toFixed(3));a+=d;});}
const TH=+(A[10]+DV[9]+.9).toFixed(3),DUR=+(A[10]+DV[9]+2.6).toFixed(2);   // TH = layar hitam
