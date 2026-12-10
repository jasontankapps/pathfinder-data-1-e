import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={16} basicObedience={"Mark your arms and legs with white chalk, drawing patterns that mirror the flow of spiritual energy you experience as you meditate on the teachings of Jaidz. Trace over these lines once again with a tiger's fang, but do not break the skin."} basicBenefit={"Gain a +4 sacred bonus to AC against attacks of opportunity made with natural attacks."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Dauntless (Sp)** ‹spell/remove fear› 3/day, ‹spell/darkvision› 2/day, or ‹spell/heroism› 1/day",icons1:["magic"],boon2:"**Courageous Roar (Sp)** You can cast ‹feat/still<_spell› ‹spell/greater heroism› three times per day. This ability is the equivalent of a 7th-level spell.",icons2:[],boon3:"**Holy Terror (Sp)** Once per day you can inscribe a symbol of Jaidz in the air that acts like a ‹spell/symbol of fear›. The symbol appears as the glowing outline of Jaidz's holy symbol and hovers stationary wherever you inscribe it. This spell requires no material components and has a casting time of only 1 minute. You can attune up to 10 creatures to the symbol without extending its casting time.",icons3:[]}}} />;
};

export default Info;
