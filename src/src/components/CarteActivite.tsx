import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Activite } from '../data/activites';

export function CarteActivite({ activite }: { activite: Activite }) {
  const complet = activite.placesRestantes === 0;
  return (
    <Link href={{ pathname: '/activites/[id]', params: { id: activite.id } }} asChild>
      <Pressable style={s.card}>
        <View style={s.row}>
          <Text numberOfLines={2} style={s.title}>{activite.titre}</Text>
          <Text style={[s.badge, complet ? s.red : s.green]}>{complet ? 'Complet' : 'Disponible'}</Text>
        </View>
        <Text style={s.muted}>{activite.categorie}</Text>
        <Text style={s.text}>{complet ? 'Aucune place restante' : `${activite.placesRestantes} places restantes`}</Text>
        <Text style={s.link}>Consulter le détail →</Text>
      </Pressable>
    </Link>
  );
}
const s = StyleSheet.create({
  card:{backgroundColor:'#fff',padding:16,marginBottom:12,borderRadius:14,borderWidth:1,borderColor:'#D8E2F0'},
  row:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:8},
  title:{flex:1,fontSize:17,fontWeight:'700',color:'#102A56'},
  badge:{overflow:'hidden',borderRadius:20,paddingHorizontal:10,paddingVertical:5,fontSize:12,fontWeight:'700'},
  red:{backgroundColor:'#FDE8E8',color:'#A61B1B'},green:{backgroundColor:'#E5F6EC',color:'#176B3A'},
  muted:{color:'#5B6B82',marginTop:8,textTransform:'capitalize'},text:{color:'#243B5A',marginTop:6},
  link:{color:'#1453A5',fontWeight:'700',marginTop:10}
});
