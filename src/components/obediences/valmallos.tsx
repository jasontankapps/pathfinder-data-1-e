import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Concordance of Rivals" sourcePage={19} basicObedience={"Spend 1 hour refining existing prayers, rituals, and spells by adding additional movements, verses, and diagrams."} basicBenefit={"Gain a +4 sacred or profane bonus on skill checks to cast a ritual."} benefitIcons={["boost"]} monitor={{simple:{boon1:"**Enduring Magic (Sp)** ‹spell/protection from chaos› 3/day, ‹spell/false life› 2/day, or ‹spell/arcane concordance› 1/day",boon2:"**Overwhelming Intricacy (Su)** When you cast a spell or spell-like ability whose casting time is at least 10 minutes, you increase the DC of saving throws to resist that spell by 1. If the spell's casting time is at least 1 hour, you instead increase the DC by 2.",boon3:"**Sophisticated Symbols (Sp)** Once per day you can cast a ‹main/symbol spell<s› (e.g., ‹spell/symbol of persuasion›) of 7th level or lower as a spell-like ability with a casting time of 1 hour and requiring no material components. Alternatively, you can use this ability once per day to eliminate any symbol spell's material component by increase its casting time to 1 hour and thereby.[^V] You can maintain only a single symbol spell created with this ability, and using this ability again causes the first symbol to dissipate."}}} />;
};

export default Info;
