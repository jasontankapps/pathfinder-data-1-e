import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="The Emerald Spire Superdungeon" sourcePage={74} basicObedience={"Pierce your flesh with red-hot metal barbs in the shape of serpent fangs."} basicBenefit={"You gain a +4 bonus on saving throws against fire."} benefitIcons={["def"]} demonic={{simple:{boon1:"‹spell/Burning Hands› 2/day",icons1:["magic"],boon2:"‹spell/Invisibility› 2/day",icons2:["magic"],boon3:"‹spell/Sepia Snake sigil› 2/day",icons3:["magic"]}}} />;
};

export default Info;
