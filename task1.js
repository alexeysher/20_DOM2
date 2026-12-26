class Participant {
    constructor(name, team, interests) {
        this.name = name;
        this.team = team;
        this.interests = [...interests];//this.interests = interests
    }

    getInfo() {
        return `Name: ${this.name}, Team: ${this.team}, 
        Interests: ${this.interests.join(", ")}`;
    }
}

function printParticipant({ name, team, interests }) {
    const [firstInterest, ...otherInterests] = interests;
    console.log("Name:", name);
    console.log("Team:", team);
    console.log("First interest:", firstInterest ?? "None");
    console.log("Other interests:", otherInterests);
}
function printParticipant_old(participant) {
    const [firstInterest, ...otherInterests] = participant.interests;
    console.log("Name:",participant.name);
    console.log("Team:",participant.team);
    console.log("First interest:", firstInterest ?? "None");
    console.log("Other interests:", otherInterests);
}

const firstParticipant = new Participant("Anna", "Design",
    ["Drawing", "Photography", "Music"]);
const secondParticipant = new Participant("Alex", "Development",
    ["JavaScript", "Games"]);

console.log(firstParticipant.getInfo());
console.log(secondParticipant.getInfo());
printParticipant(firstParticipant);
printParticipant(secondParticipant);

const interestsCopy = [...firstParticipant.interests];
interestsCopy.push("Reading");
console.log("Original interests:", firstParticipant.interests);
console.log("Updated copy:", interestsCopy);

// const arr =[1,2,3,4,5];
// const arr1 = arr
// const arr2 = [...arr];
// arr[0]= 100000
// console.log(arr1)

// console.log(arr2);