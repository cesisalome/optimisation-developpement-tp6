// Code volontairement peu typé et peu lisible.
// Objectif: demander à un agent IA un refactoring, puis faire votre propre refactor,
// et comparer (types, noms, séparation des responsabilités, immutabilité, perfs).

export default function Comp(props:any){
    let d = props.d
    let ages = []
    for (let i=0;i<d.length;i++){
        ages.push(d[i].a)
    }
    let avg = 0
    for (let j=0;j<ages.length;j++){
        avg+=ages[j]
    }
    avg = d.length>0 ? avg/d.length : 0
    return {
        title: "USERS",
        count: d.length,
        averageAge: avg,
        lines: d.map((x:any, i:number)=>{
            return `${i+1}. ${x.n} - ${x.a} years old`
        })
    }
}

// Exemple d'entrée attendue:
// Comp({ d: [{ n: "Alice", a: 22 }, { n: "Bob", a: 30 }] })

