import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="The First World, Realm of the Fey" sourcePage={26} basicObedience={"Write down a memory on a piece of paper and then burn it. This must be a memory you've never used for this purpose or told anyone about."} basicBenefit={"You gain a +4 sacred bonus to AC and CMD against attacks of opportunity provoked by moving out of a threatened space."} benefitIcons={["def"]} fey={{simple:{boon1:"**Knowledge of the Lost (Sp)** ‹spell/identify› 3/day, ‹spell/locate object› 2/day, or ‹spell/crushing despair› 1/day",icons1:["magic"],boon2:"**Forgetfulness (Sp)** Three times per day as a <strong className=\"hl\">standard action</strong>, you can alter a creature's memories as per ‹spell/modify memory›, except that doing so takes only a standard action regardless of how much time is edited. By expending two uses of this ability at once, you can modify up to 1 hour of the creature's memory; by expending all three uses at once, you can modify up to 1 day.",icons2:[],boon3:"**Absolute Solitude (Sp)** Once per day, you can cast ‹spell/imprisonment›.",icons3:[]}}} />;
};

export default Info;
