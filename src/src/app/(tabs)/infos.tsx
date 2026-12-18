import { StyleSheet, Text, View } from 'react-native';
export default function Infos() {
  return <View style={s.page}>
    <Text style={s.title}>À propos</Text>
    <Text style={s.text}>Faculté des Sciences Appliquées (FSA)</Text>
    <Text style={s.text}>Module : IAIL S5</Text>
    <Text style={s.note}>Cette application utilise des données locales. Aucune API, base de données ou authentification n’est utilisée.</Text>
  </View>;
}
const s=StyleSheet.create({page:{flex:1,padding:24,backgroundColor:'#F3F7FC',justifyContent:'center'},title:{fontSize:27,color:'#123B75',fontWeight:'800',marginBottom:18},text:{fontSize:17,color:'#263B57',marginBottom:10},note:{marginTop:18,color:'#63748A',lineHeight:23,backgroundColor:'#fff',padding:15,borderRadius:12}});
