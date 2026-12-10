import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={20} basicObedience={"Sit on the ground with your head tilted back to study the stars. Maintain the position for an hour and identify 12 constellations. If you cannot see the stars, draw the patterns of 12 constellations on a semi-permanent surface, such as a wall or hard floor."} basicBenefit={"The light radius of any light source you hold or conjure increases by 10 feet."} benefitIcons={["boost"]} celestial={{simple:{boon1:"**Aurora (Sp)** ‹spell/color spray› 3/day, ‹spell/continual flame› 2/day, or ‹spell/guiding star› 1/day",icons1:["magic"],boon2:"**Starshot (Su)** Three times per day, you can transmute up to 1 sling bullet per HD into a bullet of starlight. These bullets function as +2 ‹magic-enh/brilliant energy› bullets. Bullets of starlight last for 1 minute and shed light in a 10-foot radius.",icons2:[],boon3:"**Otherworldly Traveler (Sp)** You can cast ‹spell/interplanetary teleport› once per day.",icons3:["magic"]}}} />;
};

export default Info;
