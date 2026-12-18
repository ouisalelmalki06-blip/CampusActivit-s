import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function DetailActivite() {
  const {id}=useLocalSearchParams<{id?:string}>();
  const router=useRouter();
  const activite=activites.find(a=>a.id===id);
  const revenir=()=>{ if(router.canGoBack()) router.back(); else router.replace('/activites'); };

  if(!activite) return <View style={s.page}>
    <Text style={s.title}>Activité introuvable</Text>
    <Text style={s.text}>Aucune activité ne correspond à l’identifiant : {id ?? 'absent'}.</Text>
    <Pressable onPress={revenir} style={s.button}><Text style={s.buttonText}>Retour aux activités</Text></Pressable>
  </View>;

  const complet=activite.placesRestantes===0;
  return <ScrollView contentContainerStyle={s.page}>
    <Text style={s.title}>{activite.titre}</Text>
    <Text style={s.category}>{activite.categorie}</Text>
    <Text style={s.text}>Lieu : {activite.lieu}</Text>
    <Text style={s.text}>{activite.description}</Text>
    <View style={s.info}>
      <Text style={s.line}>Capacité : {activite.capacite}</Text>
      <Text style={s.line}>Inscrits : {activite.inscrits}</Text>
      <Text style={s.line}>Places restantes : {activite.placesRestantes}</Text>
      <Text style={[s.badge,complet?s.red:s.green]}>{complet?'Complet':'Disponible'}</Text>
    </View>
    <Pressable onPress={revenir} style={s.button}><Text style={s.buttonText}>Retour</Text></Pressable>
  </ScrollView>;
}
const s=StyleSheet.create({
  page:{flexGrow:1,padding:22,backgroundColor:'#F3F7FC'},title:{fontSize:27,color:'#123B75',fontWeight:'800',marginBottom:8},
  category:{color:'#1453A5',textTransform:'capitalize',fontWeight:'700',marginBottom:18},
  text:{color:'#34465E',fontSize:16,lineHeight:24,marginBottom:12},
  info:{backgroundColor:'#fff',padding:17,borderRadius:14,marginTop:10,borderWidth:1,borderColor:'#DCE5F0'},
  line:{color:'#263B57',fontSize:16,marginBottom:10},badge:{alignSelf:'flex-start',overflow:'hidden',paddingHorizontal:12,paddingVertical:7,borderRadius:18,fontWeight:'700',marginTop:4},
  red:{color:'#A61B1B',backgroundColor:'#FDE8E8'},green:{color:'#176B3A',backgroundColor:'#E5F6EC'},
  button:{backgroundColor:'#1453A5',padding:15,borderRadius:12,alignItems:'center',marginTop:22},buttonText:{color:'#fff',fontWeight:'700',fontSize:16}
});
