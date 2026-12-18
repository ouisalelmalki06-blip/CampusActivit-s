import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function Accueil() {
  const total = activites.length;
  const completes = activites.filter(a => a.placesRestantes === 0).length;
  const disponibles = activites.filter(a => a.placesRestantes > 0).length;
  const places = activites.reduce((sum, a) => sum + a.placesRestantes, 0);
  return <ScrollView contentContainerStyle={s.page}>
    <Text style={s.kicker}>FSA · IAIL S5</Text>
    <Text style={s.title}>CampusActivités</Text>
    <Text style={s.desc}>Découvrez le programme des activités du campus.</Text>
    <View style={s.grid}>
      {[[total,'Activités'],[completes,'Complètes'],[disponibles,'Disponibles'],[places,'Places restantes']].map(([n,label]) =>
        <View key={String(label)} style={s.stat}><Text style={s.number}>{n}</Text><Text>{label}</Text></View>
      )}
    </View>
    <Link href="/activites" asChild><Pressable style={s.btn}><Text style={s.btnText}>Toutes les activités</Text></Pressable></Link>
    <Link href={{pathname:'/activites',params:{categorie:'atelier',disponibles:'1'}}} asChild>
      <Pressable style={s.outline}><Text style={s.outlineText}>Ateliers disponibles</Text></Pressable>
    </Link>
  </ScrollView>;
}
const s=StyleSheet.create({
  page:{flexGrow:1,padding:22,backgroundColor:'#F3F7FC',justifyContent:'center'},
  kicker:{color:'#537096',fontWeight:'700',marginBottom:8},title:{fontSize:30,fontWeight:'800',color:'#123B75'},
  desc:{fontSize:16,color:'#53657D',marginTop:8,marginBottom:24},
  grid:{flexDirection:'row',flexWrap:'wrap',gap:12,marginBottom:24},
  stat:{width:'47%',backgroundColor:'#fff',padding:17,borderRadius:14,borderWidth:1,borderColor:'#DCE5F0'},
  number:{fontSize:28,color:'#1453A5',fontWeight:'800'},
  btn:{backgroundColor:'#1453A5',borderRadius:12,padding:16,alignItems:'center',marginBottom:12},
  btnText:{color:'#fff',fontWeight:'700',fontSize:16},
  outline:{borderColor:'#1453A5',borderWidth:1,borderRadius:12,padding:15,alignItems:'center'},
  outlineText:{color:'#1453A5',fontWeight:'700',fontSize:16}
});
