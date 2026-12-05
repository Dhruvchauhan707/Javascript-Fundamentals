//Print numbers from 1 to 10 but skip 5, and stop after 8.

for(let a=1;a<=10;a++)
{
    if(a==5) continue;
    if(a==8) break;
    console.log(a);
}

/*
What I Learned:
1. break is used to terminate a loop immediately.
2. continue skips the current iteration.
3. After continue, the loop moves to its next iteration.
4. After break, the loop stops completely.
5. Both break and continue can control loop execution.
6. Learned how to skip 5 and stop before printing 8.
*/