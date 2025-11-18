import Experience from '../Experience';

export default function ExperienceExample() {
  return (
    <div className="space-y-0">
      <Experience
        sectionTitle="Volunteer Experience"
        icon="volunteer"
        items={[
          {
            title: "Rocket League Esports Assistant Coach",
            organization: "Robert G. Cole High School Esports Program",
            location: "San Antonio, TX",
            dateRange: "August 2024-Present",
            responsibilities: [
              "Leading and teaching strategies and gameplay to rocket league esports players",
              "Assisting with technical difficulties within the competitive LAN center",
              "Managing Esports Rocket League"
            ]
          }
        ]}
      />
      
      <Experience
        sectionTitle="Leadership Experience"
        icon="leadership"
        items={[
          {
            title: "Rocket League Team Captain",
            organization: "Robert G. Cole High School Esports Program",
            location: "San Antonio, TX",
            dateRange: "August 2022-2024",
            responsibilities: [
              "Network with other team managers to schedule scrimmages and monitor the course of official matches",
              "Collaborate other managers within the program ensure a smooth and organized official competition match and effectively schedule events",
              "Manage and organize the schedules of 4 team members to effectively organize practices and scrimmages",
              "Act as the point of contact for the team and oversee all communications with other collegiate teams"
            ]
          }
        ]}
      />
    </div>
  );
}
