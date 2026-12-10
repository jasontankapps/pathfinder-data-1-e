import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={28} basicObedience={"Wrap yourself in a robe of feathers and immerse yourself in saltwater, holding your breath for as long as possible. Climb out of the water, kneel down, and pray until the robe dries."} basicBenefit={"Gain a +4 sacred bonus on saving throws against effects with the water descriptor and effects from flying creatures."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Winged Blessing (Sp)** ‹spell/feather fall› 3/day, ‹spell/levitate› 2/day, or ‹spell/water breathing› 1/day",icons1:["magic"],boon2:"**Aspect of the Wind (Su)** Avian wings sprout from your back, granting you a fly speed of 30 feet with average maneuverability.",icons2:[],boon3:"**Body of Water (Su)** Your body becomes permanently fluid and malleable, making you immune to critical hits and sneak attacks. In addition, you can move through an area as small as one-quarter your space without ‹misc/squeezing› or one-eighth your space when squeezing.",icons3:[]}}} />;
};

export default Info;
