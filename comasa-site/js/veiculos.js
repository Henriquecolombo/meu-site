// Fotos: rode tools/baixar_imagens.py para preencher img/veiculos/
const CATEGORIAS = { suv: "SUVs", hatch: "Hatches", sedan: "Sedans", picape: "Picapes" };
const VEICULOS = [
 {id:"tera",nome:"Volkswagen Tera",cat:"suv",versoes:["170 TSI","Comfort","High"],desc:"SUV compacto com visual robusto, motor turbo e tecnologia embarcada para o dia a dia."},
 {id:"nivus",nome:"Volkswagen Nivus",cat:"suv",versoes:["Comfortline","Highline","GTS"],desc:"SUV cupê com design esportivo, conectividade e motor TSI ágil na cidade e na estrada."},
 {id:"tcross",nome:"Volkswagen T-Cross",cat:"suv",versoes:["Sense","200 TSI","Comfortline","Highline","Extreme"],desc:"SUV espaçoso e versátil, com bom porta-malas e itens de segurança para toda a família."},
 {id:"taos",nome:"Volkswagen Taos",cat:"suv",versoes:["Comfortline","Highline"],desc:"SUV médio com muito espaço interno, acabamento refinado e motor turbo."},
 {id:"tiguan",nome:"Volkswagen Tiguan Allspace",cat:"suv",versoes:["R-Line"],desc:"SUV de sete lugares com visual R-Line, conforto premium e tração integral."},
 {id:"id4",nome:"Volkswagen ID.4",cat:"suv",versoes:["100% elétrico"],desc:"SUV 100% elétrico: silêncio, desempenho instantâneo e zero emissões."},
 {id:"polo-track",nome:"Volkswagen Polo Track",cat:"hatch",versoes:["Track","Robust"],desc:"Hatch acessível com a qualidade Volkswagen e ótimo custo-benefício."},
 {id:"polo",nome:"Volkswagen Polo",cat:"hatch",versoes:["MPI","TSI","Sense","Comfortline","Highline","GTS"],desc:"Hatch completo, com direção precisa, tecnologia e versões para cada perfil."},
 {id:"virtus",nome:"Volkswagen Virtus",cat:"sedan",versoes:["TSI","Comfortline","Highline","Exclusive"],desc:"Sedan elegante com porta-malas generoso, conforto e motor TSI econômico."},
 {id:"jetta",nome:"Volkswagen Jetta",cat:"sedan",versoes:["GLI"],desc:"Sedan esportivo GLI, com alto desempenho e acabamento sofisticado."},
 {id:"saveiro",nome:"Volkswagen Nova Saveiro",cat:"picape",versoes:["Robust CS","Robust CD","Trendline CS","Extreme CD"],desc:"Picape compacta para trabalho e lazer, com capacidade de carga e conforto de carro."},
 {id:"amarok",nome:"Volkswagen Nova Amarok",cat:"picape",versoes:["V6 Comfortline","V6 Highline","V6 Extreme"],desc:"Picape média V6 com força, tecnologia e conforto para trabalho pesado e aventura."}
];
for (const v of VEICULOS) v.img = `img/veiculos/${v.id}.webp`;
