import { useTranslation } from "react-i18next";
import Footer from "src/components/common/footer";
import { H4 } from "src/components/common/headers";
import Navbar from "src/components/common/navbar";

import { Member, members, Role } from "../../store/members";
import MemberCard from "./MemberCard";
import { DEPUTY_TEAM_LEADER_IDS, roleLabels, TEAM_LEADER_IDS } from "./roles";

const Section = ({ title, members }: { title: string; members: Member[] }) => {
  return (
    <section className="content my-8">
      <div className="flex flex-col items-center">
        <H4>{title}</H4>
      </div>
      <div className="flex flex-wrap justify-center gap-6 mt-6">
        {members.map((member) => (
          <MemberCard key={`leader-${member.id}`} member={member} />
        ))}
      </div>
    </section>
  );
};

const CompactSection = ({
  title,
  members,
}: {
  title: string;
  members: Member[];
}) => {
  if (members.length === 0) return null;
  return (
    <section className="content my-8">
      <div className="flex flex-col items-center">
        <H4>{title}</H4>
        <p className="mt-1 text-sm text-grey-light">{members.length}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6 max-w-[760px] mx-auto">
        {members.map((member) => (
          <MemberCard key={member.id} member={member} compact />
        ))}
      </div>
    </section>
  );
};

const byYearDesc = (a: Member, b: Member) => b.year - a.year;

const Members = () => {
  const activeMembers = members.filter((m) => m.status === "ACTIVE");
  const teamLeaders = activeMembers.filter((member) =>
    TEAM_LEADER_IDS.includes(member.id),
  );
  const deputyTeamLeaders = activeMembers.filter((member) =>
    DEPUTY_TEAM_LEADER_IDS.includes(member.id),
  );

  const graduatedMembers = members
    .filter((m) => m.status === "GRADUATED")
    .sort(byYearDesc);
  const inactiveMembers = members
    .filter((m) => m.status === "INACTIVE")
    .sort(byYearDesc);

  const sortedLeaders = [...teamLeaders].sort((a, b) => {
    const priorityA = TEAM_LEADER_IDS.indexOf(a.id);
    const priorityB = TEAM_LEADER_IDS.indexOf(b.id);
    return priorityA - priorityB;
  });
  const sortedDeputyLeaders = [...deputyTeamLeaders].sort((a, b) => {
    const priorityA = DEPUTY_TEAM_LEADER_IDS.indexOf(a.id);
    const priorityB = DEPUTY_TEAM_LEADER_IDS.indexOf(b.id);
    return priorityA - priorityB;
  });
  const { t } = useTranslation();

  return (
    <div className="w-full">
      <div className="fixed top-0 left-0 w-full z-10 content-wrapper">
        <Navbar mode="light" hasBackground={true} />
      </div>
      <div className="flex flex-col items-center content pb-16">
        <h1 className="py-[120px] text-6xl font-bold">
          {t("membersPage.title")}
        </h1>
        <div className="flex flex-col gap-44">
          {(sortedLeaders.length > 0 || sortedDeputyLeaders.length > 0) && (
            <section className="content my-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-2 mt-4 items-stretch">
                {sortedLeaders.length > 0 && (
                  <div className="flex flex-col items-center h-full min-h-0">
                    <H4>{t("membersPage.teamLeaders")}</H4>
                    <div className="mt-4 flex-1 flex flex-col items-center w-full min-h-0">
                      {sortedLeaders.map((member) => (
                        <MemberCard
                          key={`leader-${member.id}`}
                          member={member}
                          className="h-full"
                        />
                      ))}
                    </div>
                  </div>
                )}
                {sortedDeputyLeaders.length > 0 && (
                  <div className="flex flex-col items-center h-full min-h-0">
                    <H4>{t("membersPage.deputyTeamLeaders")}</H4>
                    <div className="mt-4 flex-1 flex flex-col items-center w-full min-h-0">
                      {sortedDeputyLeaders.map((member) => (
                        <MemberCard
                          key={`deputy-${member.id}`}
                          member={member}
                          className="h-full"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
          {(
            [
              Role.Frontend,
              Role.Backend,
              Role.App,
              Role.Designer,
              Role.Manager,
              Role.DevOps,
              Role.Education,
            ] as Role[]
          ).map((role) => {
            const filteredMembers = activeMembers.filter((member) =>
              member.roles.includes(role),
            );
            if (filteredMembers.length === 0) return null;
            return (
              <Section
                key={role}
                title={roleLabels[role]}
                members={filteredMembers}
              />
            );
          })}
          <CompactSection
            title={t("membersPage.graduated")}
            members={graduatedMembers}
          />
          <CompactSection
            title={t("membersPage.inactive")}
            members={inactiveMembers}
          />
        </div>
      </div>
      <Footer mode="light" />
    </div>
  );
};

export default Members;
