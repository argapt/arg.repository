const DV=[4.833,4.362,3.788,5.564,4.833,11.233,7.236,6.034,6.531,5.642],JEDA=[0,.8,.4,.5,.5,.4,.6,.4,.5,1.0];
const A=[0];{let a=.6;DV.forEach((d,i)=>{a+=JEDA[i];A.push(+a.toFixed(3));a+=d;});}
const TH=+(A[10]+DV[9]+.55).toFixed(3),DUR=+(A[10]+DV[9]+2.4).toFixed(2);   // TH = layar hitam
