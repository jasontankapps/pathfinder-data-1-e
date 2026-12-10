import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="The First World, Realm of the Fey" sourcePage={22} basicObedience={"Carve or sculpt a figurine, then split it in two and repair it or bind the pieces together."} basicBenefit={"You gain hardness 1 for the next 24 hours as your skin stiffens and takes on a gray pallor."} benefitIcons={["def"]} fey={{simple:{boon1:"**Blessing of the Twins (Sp)** ‹spell/ill omen› 3/day, ‹spell/mirror image› 2/day, or ‹spell/hold person› 1/day",icons1:["magic"],boon2:"**Statuesque (Sp)** You can cast statue three times per day.",icons2:[],boon3:"**Endbringer (Sp)** You can cast storm of vengeance once per day.",icons3:[]}}} />;
};

export default Info;
