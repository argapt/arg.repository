const DV=[6.034, 7.158, 7.001, 7.001, 6.191, 6.426, 5.642, 7.706, 5.251, 6.922],JEDA=[0, 0.6, 0.4, 0.5, 0.4, 0.4, 0.3, 0.6, 0.5, 0.8];
const A=[0];{let a=.6;DV.forEach((d,i)=>{a+=JEDA[i];A.push(+a.toFixed(3));a+=d;});}
const TH=+(A[10]+DV[9]+.45).toFixed(3),DUR=+(A[10]+DV[9]+1.9).toFixed(2);
