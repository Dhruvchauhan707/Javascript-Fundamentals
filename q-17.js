//Print numbers from 1 to 10 but skip 5, and stop after 8.

for(let a=1;a<=10;a++)
{
    if(a==5) continue;
    if(a==8) break;
    console.log(a);
}