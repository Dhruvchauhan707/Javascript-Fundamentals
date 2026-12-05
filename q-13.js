// Print a day name based on a number from 1 to 7.

const day = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    case 7:
        console.log("Sunday");
        break;

    default:
        console.log("Invalid input");
        break;
}


/*
What I Learned:
1. switch is used to compare one expression against multiple values.
2. case defines individual matching values.
3. break stops execution after a matching case.
4. default executes when no case matches.
5. switch is useful when checking multiple fixed values.
6. Learned how to print day names using numbers from 1 to 7.
*/