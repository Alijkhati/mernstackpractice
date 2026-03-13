//default function/built-in
//custom

//defination

//print 1-10 without loop
//recursive function
    //calling itself is called recursive function
    //eg
    // function functionName(){
        
    //     functionName();
    // }
    
let i=1;
const toPrint=(n)=>{
    if(i<=n){
        console.log(i);
        i++;
        toPrint(n);
    }
}
toPrint(10)


//database 1000,users table,username
//username=alij
//if username exists==> extra number add =>unique


//db check if username unique or not
    //unique





// const categories=[
//     {
//         name:"Motor Tools & DIY",
//         subCat:[
//             {
//                 name:'Libricants',
//                 subCat:null
//             },
//             {
//                 name:'Motor Oil',
//                 subCat:null
//             }
//             ]
//     }

// ]    \


const document=[
    {
        title:'Chapter 1:Introduction',
        detail:'some texts',
        sections:[
            {
                title:'Section 1.1:Introduction',
                detail:'some detail value',
                sections:null
            },
            {
                title:'Section 1.2:History',
                detail:'some detail value of new sections',
                sections:[
                    {
                        title:'Section 1.2.1:History of the company',
                        detail:'some detail value of new sections',
                        sections:null
                    }
                ]
            }
        ],
    },
    {
        title:'Chapter 2:Literature Review',
        detail:'some texts',
        sections: null,
    }
]

const printDocument = (data, i = 0) => {
    if (data) {
        let space = '\t'.repeat(i);

        for (let item of data) {
            console.log(space , item.title);
            console.log(space , item.detail);

            if (item.sections) {
                printDocument(item.sections, i + 1);
            }
        }
    }
}

printDocument(document);


//