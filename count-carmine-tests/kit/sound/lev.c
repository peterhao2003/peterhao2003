// lev <wav>... : name, seconds, peak dB, loudest 50 ms after A-weighting (how loud an ear finds it), in dB below full scale
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
#define N 2048
static void fft(double*re,double*im,int n){for(int i=1,j=0;i<n;i++){int b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){double t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t;}}
 for(int l=2;l<=n;l<<=1){double a=-2*M_PI/l,wr=cos(a),wi=sin(a);for(int i=0;i<n;i+=l){double cr=1,ci=0;for(int k=0;k<l/2;k++){double xr=re[i+k+l/2]*cr-im[i+k+l/2]*ci,xi=re[i+k+l/2]*ci+im[i+k+l/2]*cr;
  re[i+k+l/2]=re[i+k]-xr;im[i+k+l/2]=im[i+k]-xi;re[i+k]+=xr;im[i+k]+=xi;double t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t;}}}}
static double Aw(double f){double q=f*f,r=12194.*12194*q*q/((q+20.6*20.6)*sqrt((q+107.7*107.7)*(q+737.9*737.9))*(q+12194.*12194));return r*1.2589;}
int main(int c,char**v){for(int q=1;q<c;q++){FILE*f=fopen(v[q],"rb");if(!f)continue;fseek(f,0,2);long sz=ftell(f);rewind(f);uint8_t*b=malloc(sz);if(fread(b,1,sz,f)!=(size_t)sz){fclose(f);free(b);continue;}fclose(f);
  long p=12;int16_t*d=0;long n=0;while(p+8<=sz){uint32_t l;memcpy(&l,b+p+4,4);if(!memcmp(b+p,"data",4)){d=(int16_t*)(b+p+8);n=l/2;if(p+8+(long)l>sz)n=(sz-p-8)/2;break;}p+=8+l+(l&1);}
  if(!d){free(b);continue;}double pk=1e-9,best=1e-20;for(long i=0;i<n;i++){double a=fabs(d[i]/32768.);if(a>pk)pk=a;}double re[N],im[N];
  for(long s=0;s==0||s+N/4<n;s+=N/4){for(int k=0;k<N;k++){re[k]=s+k<n?d[s+k]/32768.:0;im[k]=0;}fft(re,im,N);double e=0;for(int k=1;k<N/2;k++){double w=Aw(k*44100./N);e+=2*(re[k]*re[k]+im[k]*im[k])*w*w;}e/=(double)N*N;if(e>best)best=e;}
  const char*nm=strrchr(v[q],'/');nm=nm?nm+1:v[q];printf("%s\t%.3f\t%.1f\t%.1f\n",nm,n/44100.,20*log10(pk),10*log10(best));free(b);}return 0;}
