import { useEffect } from 'react';

import './Notification.css';

const Notification = ({ notification, delete: onDelete, className }) => {
    const { id, expires } = notification;

    // Remove the notification once its expiration time has passed (if it has one).
    // The timer is cleared on unmount so it never fires for a removed component.
    useEffect(() => {
        if (!expires) {
            return undefined;
        }
        const timeoutId = setTimeout(() => onDelete(id), expires);
        return () => clearTimeout(timeoutId);
    }, [id, expires, onDelete]);

    if (notification.deleted) {
        return null;
    }

    // removing 'New' if the notification is old or already seen
    const isNewClasses = ['NewNotif'];
    if (!notification.new) {
        isNewClasses.push('Hide');
    }
    const isNew = <p className={isNewClasses.join(' ')}>new</p>;

    const deleteButton = (
        <div role='button' className='material-icons Nofity-delete' onClick={() => onDelete(id)}>delete_forever</div>
    );

    switch (notification.type) {
        case 'text':
            return (
                <div className={className}>
                    {isNew}
                    <div className='Notify-title'>{notification.title}</div>
                    <div className='Notify-text'>{notification.text}</div>
                    {deleteButton}
                </div>
            );

        case 'bonus':
            return (
                <div className={className}>
                    {isNew}
                    <div className='Notify-title Bonus-title'>{notification.title}</div>
                    <div className='Notify-text Bonus-text'>{notification.requirement}</div>
                    {deleteButton}
                </div>
            );

        case 'Promotion':
            return (
                <div className={className}>
                    {isNew}
                    <img className='Notification-img Promotion-img' src={notification.image} alt={notification.title} />
                    <a href={notification.link} className='Notify-text Promotion-text'>
                        <div className='Notify-title Promotion-title'>{notification.title}</div>
                    </a>
                    {deleteButton}
                </div>
            );

        default:
            return null;
    }
};

export default Notification;
