import { useState } from "react";
import { useTranslation } from "react-i18next";
import cn from "src/utils/cn/index.ts";

import { Member, Role } from "../../store/members";
import Modal from "./modal.tsx";
import { roleLabels, roleStyles } from "./roles.ts";

const MilitaryBadge = () => (
  <span role="img" aria-label="군복무 중" title="군복무 중" className="ml-1.5">
    🪖
  </span>
);

const MemberCard = ({
  member,
  className,
  compact = false,
}: {
  member: Member;
  className?: string;
  compact?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { i18n } = useTranslation();
  const displayName =
    (i18n.language === "ko-KR" ? member.name.ko : member.name.en) ||
    member.name.ko;

  const handleCardClick = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  if (compact) {
    return (
      <>
        <div
          className={cn(
            "flex items-center gap-3 w-full bg-gray-50 rounded-2xl border border-border px-3 py-2.5 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-gray-100 hover:-translate-y-0.5",
            className,
          )}
          role="button"
          tabIndex={0}
          onClick={handleCardClick}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              handleCardClick();
            }
          }}
        >
          {member.profileImage === "/favicon.svg" ? (
            <div className="size-10 shrink-0 rounded-xl bg-gray-200 text-gray-400 font-bold grid place-items-center">
              {member.name.ko.charAt(0)}
            </div>
          ) : (
            <img
              src={member.profileImage}
              alt={member.name.ko}
              className="size-10 shrink-0 rounded-xl object-cover"
            />
          )}
          <div className="min-w-0 flex-1">
            <div className="font-bold font-gangwon-edu-power text-gray-900 truncate">
              {displayName}
              {member.militaryService && <MilitaryBadge />}
            </div>
            <div className="flex flex-wrap gap-1 mt-1">
              {member.roles
                .filter((r) => r !== Role.Education)
                .map((r) => (
                  <span
                    key={r}
                    className={cn(
                      "px-2 rounded-full text-xs font-medium border",
                      roleStyles[r].text,
                      roleStyles[r].bg,
                    )}
                  >
                    {roleLabels[r]}
                  </span>
                ))}
            </div>
          </div>
          <div className="flex flex-col items-end gap-1 shrink-0">
            <span className="text-blue-600 font-semibold text-xs bg-blue-50 border border-blue-200 rounded-md px-2">
              {member.year}
            </span>
            {member.githubID && (
              <a
                href={`https://github.com/${member.githubID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-inconsolata text-xs text-gray-600 hover:text-blue-600 transition-colors max-w-[130px] truncate"
                onClick={(e) => e.stopPropagation()}
              >
                @{member.githubID}
              </a>
            )}
          </div>
        </div>
        {isOpen && (
          <Modal isOpen={isOpen} onClose={handleClose} member={member} />
        )}
      </>
    );
  }

  return (
    <>
      <div
        className={cn(
          "group w-[280px] bg-white rounded-2xl flex flex-col p-6 border border-border cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-gray-100 hover:-translate-y-2 hover:border-border",
          className,
        )}
        role="button"
        tabIndex={0}
        onClick={handleCardClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            handleCardClick();
          }
        }}
      >
        <div className="relative overflow-hidden rounded-xl mb-5">
          <img
            src={member.profileImage}
            alt={member.name.ko}
            className="w-full aspect-square object-cover"
          />
        </div>

        <div className="flex-1 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold font-gangwon-edu-power text-gray-900">
              {displayName}
              {member.militaryService && <MilitaryBadge />}
            </h2>
            <div className="flex flex-wrap gap-2">
              {member.roles
                .filter((r) => r !== Role.Education)
                .map((r) => (
                  <span
                    key={r}
                    className={cn(
                      `px-2 py-1 rounded-full text-sm font-medium border transition-colors duration-200`,
                      roleStyles[r].text,
                      roleStyles[r].bg,
                    )}
                  >
                    {roleLabels[r]}
                  </span>
                ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="border-t border-border/50" />

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg border border-border transition-colors duration-200 hover:bg-gray-100">
                <span className="text-gray-500">@</span>
                {member.githubID ? (
                  <a
                    href={`https://github.com/${member.githubID}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 transition-colors duration-200 font-inconsolata text-sm font-medium text-gray-600"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {member.githubID}
                  </a>
                ) : (
                  <span className="font-inconsolata text-sm font-medium text-gray-600">
                    {displayName}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg border border-blue-200">
                <span className="text-blue-600 font-semibold text-sm">
                  {member.year}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <Modal isOpen={isOpen} onClose={handleClose} member={member} />
      )}
    </>
  );
};

export default MemberCard;
